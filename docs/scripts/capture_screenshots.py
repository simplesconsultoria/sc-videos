# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pillow",
#     "playwright",
# ]
# ///
"""Capture the screenshots of the documentation, in Volto and Plone Aurora.

Start the backend with the demo sites, the Volto frontend, and the Plone
Aurora frontend first (``make backend-create-site``, ``make backend-start``,
``make volto-start``, ``make aurora-start``), then run
``make docs-screenshots`` from the repository root. Pass ``volto`` or
``aurora`` to capture one frontend only.

The script changes nothing on the sites: the example content of the demo
sites, ``volto`` and ``aurora``, has every video and page it shows, and it
leaves the add forms without saving them. The window is 1180 pixels wide,
and each image is scaled down to 740 pixels, as the Plone documentation
style guide asks.
"""

from base64 import b64encode
from pathlib import Path
from PIL import Image
from playwright.sync_api import Locator
from playwright.sync_api import Page
from playwright.sync_api import sync_playwright
from urllib.parse import quote

import hashlib
import hmac
import json
import os
import subprocess
import sys
import urllib.request
import uuid


BACKEND = os.environ.get("BACKEND_URL", "http://localhost:8080")
VOLTO = os.environ.get("VOLTO_URL", "http://localhost:3000")
AURORA = os.environ.get("AURORA_URL", "http://localhost:3100")
USERNAME = os.environ.get("PLONE_USERNAME", "admin")
PASSWORD = os.environ.get("PLONE_PASSWORD", "admin")
# Plone Aurora signs its session cookie with COOKIE_SECRET, "default" if unset.
COOKIE_SECRET = os.environ.get("COOKIE_SECRET", "default")

#: A Video of the example content of both demo sites.
VIDEO = "/videos/world-plone-day-2026-brasilia-brazil"
#: The address that the add form fetches the metadata of.
VIDEO_URL = "https://www.youtube.com/watch?v=x7QX9tQxEBc"
#: The play button of the player of videos-core, in both frontends.
PLAY_BUTTON = ".video-player__play-button"
VIEWPORT = {"width": 1180, "height": 820}
WIDTH = 740
TIMEOUT = 60_000
OUTPUT = Path(__file__).parents[1] / "docs" / "_static" / "screenshots"

#: Turns off transitions, animations and the blinking caret, so two runs give
#: the same images.
STABILIZE = """
*, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    caret-color: transparent !important;
}
"""


def get_token(site: str) -> str:
    """Log in to a Plone site through the REST API.

    :param site: The id of the site, ``volto`` or ``aurora``.
    :returns: The JSON Web Token of the user.
    """
    request = urllib.request.Request(  # noqa: S310
        f"{BACKEND}/{site}/@login",
        data=json.dumps({"login": USERNAME, "password": PASSWORD}).encode(),
        headers={"Accept": "application/json", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(request) as response:  # noqa: S310
        return json.load(response)["token"]


def sign_cookie(value: str | dict[str, str]) -> str:
    """Sign a cookie value as ``@plone/react-router`` does.

    :param value: The value to keep in the cookie.
    :returns: The signed value.
    """
    encoded = b64encode(json.dumps(value).encode()).decode()
    digest = hmac.new(COOKIE_SECRET.encode(), encoded.encode(), hashlib.sha256)
    signature = b64encode(digest.digest()).decode().rstrip("=")
    return quote(f"{encoded}.{signature}", safe="")


def aurora_cookies(token: str, url: str) -> list[dict]:
    """The cookies of a login in Plone Aurora.

    Each version of Plone Aurora ignores the cookies of the others.

    :param token: The JSON Web Token of the user.
    :param url: The address of the site.
    :returns: The cookies, for ``add_cookies`` of a browser context.
    """
    session = str(uuid.uuid4())
    values = {
        "aurora_auth": {"token": token, "session": session},
        "aurora_auth_session": session,
        # The only cookie, before Plone Aurora renamed it
        "auth_seven": token,
    }
    return [
        {
            "name": name,
            "value": sign_cookie(value),
            "url": url,
            "httpOnly": True,
            "sameSite": "Lax",
        }
        for name, value in values.items()
    ]


def save(page: Page, name: str, element: Locator | None = None) -> None:
    """Take a screenshot and scale it to the documentation width.

    :param page: The browser page.
    :param name: The file name, without extension.
    :param element: The element to photograph, or the whole window.
    """
    path = OUTPUT / f"{name}.png"
    page.add_style_tag(content=STABILIZE)
    page.mouse.move(0, 0)
    page.wait_for_timeout(800)
    (element or page).screenshot(path=path)
    with Image.open(path) as image:
        if image.width > WIDTH:
            height = round(image.height * WIDTH / image.width)
            image = image.resize((WIDTH, height), Image.Resampling.LANCZOS)
        image.save(path, optimize=True)
    print(f"Saved {path.name}")


def volto(page: Page) -> None:
    """Capture a Video, the Video block, and the add form in Volto.

    :param page: A browser page logged in to Volto.
    """
    # Volto shows the description above the player: a taller window keeps the
    # title and the player in one picture.
    page.set_viewport_size({"width": VIEWPORT["width"], "height": 1180})
    page.goto(VIDEO, wait_until="networkidle")
    page.locator(PLAY_BUTTON).first.wait_for()
    save(page, "volto-video-view")
    page.set_viewport_size(VIEWPORT)

    # The front page of the demo site embeds a Video with the Video block.
    page.goto("/", wait_until="networkidle")
    page.locator(PLAY_BUTTON).first.scroll_into_view_if_needed()
    save(page, "volto-video-block")

    # The add form is left without saving: nothing is created.
    page.goto("/videos/add?type=Video", wait_until="networkidle")
    page.get_by_placeholder("Please, inform the url of a video").wait_for()
    save(page, "volto-add-video")


def aurora(page: Page) -> None:
    """Capture the add form, a Video, and the Video block in Plone Aurora.

    :param page: A browser page logged in to Plone Aurora.
    """
    # The buttons work once the page is hydrated.
    page.goto("/@@add/videos?type=Video", wait_until="networkidle")
    field = page.get_by_role("textbox", name="Video URL")
    field.wait_for()
    save(page, "aurora-add-video")

    # Fetching the metadata opens the default add form, which is left without
    # saving: nothing is created.
    field.fill(VIDEO_URL)
    page.get_by_role("button", name="Fetch metadata").click()
    page.get_by_role("tab", name="Metadata").wait_for()
    page.wait_for_load_state("networkidle")
    save(page, "aurora-add-video-form")

    page.goto(VIDEO, wait_until="networkidle")
    page.locator(PLAY_BUTTON).first.wait_for()
    save(page, "aurora-video-view")

    # The front page of the demo site embeds a Video with the Video block.
    page.goto("/", wait_until="networkidle")
    page.locator(PLAY_BUTTON).first.scroll_into_view_if_needed()
    save(page, "aurora-video-block")


def main() -> None:
    """Log in to both demo sites, then capture both frontends."""
    OUTPUT.mkdir(parents=True, exist_ok=True)
    # The browser of the Playwright version this script runs with.
    subprocess.run(
        [sys.executable, "-m", "playwright", "install", "chromium"], check=True
    )
    only = set(sys.argv[1:]) or {"volto", "aurora"}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        if "volto" in only:
            token = get_token("volto")
            context = browser.new_context(viewport=VIEWPORT, base_url=VOLTO)
            context.set_default_timeout(TIMEOUT)
            context.add_cookies([{"name": "auth_token", "value": token, "url": VOLTO}])
            volto(context.new_page())
        if "aurora" in only:
            token = get_token("aurora")
            context = browser.new_context(viewport=VIEWPORT, base_url=AURORA)
            context.set_default_timeout(TIMEOUT)
            context.add_cookies(aurora_cookies(token, AURORA))
            aurora(context.new_page())
        browser.close()


if __name__ == "__main__":
    main()

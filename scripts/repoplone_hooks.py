"""Release steps of this repository that repoplone does not have built in.

repoplone releases one frontend package, the Volto add-on. The shared core
and the Aurora add-on are released with it, in the same version.
"""

from pathlib import Path
from repoplone.release import _types as t
from repoplone.utils import display as dutils
from repoplone.utils.versions import convert_python_node_version
from typing import Any

import json
import subprocess


def _set_versions(package_json: Path, version: str, released: set[str]) -> str:
    """Set the package's version, and its ranges on the other released packages.

    :returns: the name of the package.
    """
    data = json.loads(package_json.read_text())
    data["version"] = version
    for section in ("dependencies", "peerDependencies"):
        for name, spec in data.get(section, {}).items():
            if name in released and not spec.startswith("workspace:"):
                data[section][name] = f"^{version}"
    package_json.write_text(json.dumps(data, indent=2) + "\n")
    return data["name"]


def _build_changelog(path: Path, name: str, version: str, draft: bool) -> str:
    args = ["uvx", "towncrier", "build", "--config", "towncrier.toml"]
    args += ["--name", name, "--version", version]
    args.append("--draft" if draft else "--yes")
    result = subprocess.run(args, cwd=path, capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError(f"towncrier failed in {path}: {result.stderr}")
    return result.stdout


def release_npm_packages(
    step_id: str,
    title: str,
    settings: t.RepositorySettings,
    state: t.PipelineState,
    packages: list[str] | None = None,
    **kwargs: Any,
) -> bool:
    """Give each package the release's version and build its changelog.

    :param packages: paths of the packages, relative to the repository root.
    """
    version = convert_python_node_version(state.next_version)
    paths = [settings.root_path / package for package in packages or []]
    released = {
        json.loads((path / "package.json").read_text())["name"] for path in paths
    }
    for path in paths:
        if state.dry_run:
            name = json.loads((path / "package.json").read_text())["name"]
            _build_changelog(path, name, version, draft=True)
            dutils.indented_print(f"- Would release {name}: {version}")
            continue
        name = _set_versions(path / "package.json", version, released)
        _build_changelog(path, name, version, draft=False)
        dutils.indented_print(f"- Released {name}: {version}")
    return True

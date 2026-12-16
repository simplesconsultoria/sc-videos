### Defensive settings for make:
#     https://tech.davis-hansson.com/p/make/
SHELL:=bash
.ONESHELL:
.SHELLFLAGS:=-eu -o pipefail -O inherit_errexit -c
.SILENT:
.DELETE_ON_ERROR:
MAKEFLAGS+=--warn-undefined-variables
MAKEFLAGS+=--no-builtin-rules

CURRENT_DIR:=$(shell dirname $(realpath $(lastword $(MAKEFILE_LIST))))
GIT_FOLDER=$(CURRENT_DIR)/.git

# Settings of the repository, from repository.toml
REPOPLONE ?= uvx --prerelease=allow repoplone
REPOSITORY_SETTINGS := $(shell $(REPOPLONE) settings dump)
# $(call setting,<jq filter>): one value of the settings
setting = $(shell echo '$(REPOSITORY_SETTINGS)' | jq -r '$(1)')
# $(call component,<component name>,<key>): one value of a component
component = $(call setting,.components[] | select(.name == "$(1)") | .$(2))

PROJECT_NAME := $(call setting,.name)
STACK_NAME=${PROJECT_NAME}
# The frontends the local stack starts, as docker-compose.yml profiles
STACK_PROFILES ?= volto aurora
COMPOSE := docker compose -f docker-compose.yml $(foreach profile,$(STACK_PROFILES),--profile $(profile))
# The hostnames of the local stack, as docker-compose.yml reads them
export STACK_BASE_HOSTNAME ?= $(PROJECT_NAME).localhost
export STACK_VOLTO_HOSTNAME ?= volto.$(STACK_BASE_HOSTNAME)
export STACK_AURORA_HOSTNAME ?= aurora.$(STACK_BASE_HOSTNAME)

IMAGE_NAME_PREFIX := $(call setting,.container_images_prefix)
BACKEND_IMAGE_NAME := $(call component,backend,image_name)
VOLTO_IMAGE_NAME := $(call component,volto,image_name)
AURORA_IMAGE_NAME := $(call component,aurora,image_name)

# Environment variables to be exported
export PLONE_VERSION := $(call component,backend,base_package_version)
export VOLTO_VERSION := $(call component,volto,volto_version)
export AURORA_VERSION := $(call component,aurora,base_package_version)

# We like colors
# From: https://coderwall.com/p/izxssa/colored-makefile-for-golang-projects
RED=`tput setaf 1`
GREEN=`tput setaf 2`
RESET=`tput sgr0`
YELLOW=`tput setaf 3`

.PHONY: all
all: install

# Add the following 'help' target to your Makefile
# And add help text after each target name starting with '\#\#'
.PHONY: help
help: ## This help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'


.PHONY: debug-settings
debug-settings:  ## Debug settings
	@echo "Debug settings"
	@echo "PROJECT_NAME: $(PROJECT_NAME)"
	@echo "PLONE_VERSION: $(PLONE_VERSION)"
	@echo "VOLTO_VERSION: $(VOLTO_VERSION)"
	@echo "AURORA_VERSION: $(AURORA_VERSION)"
	@echo "IMAGE_NAME_PREFIX: $(IMAGE_NAME_PREFIX)"
	@echo "BACKEND_IMAGE_NAME: $(BACKEND_IMAGE_NAME)"
	@echo "VOLTO_IMAGE_NAME: $(VOLTO_IMAGE_NAME)"
	@echo "AURORA_IMAGE_NAME: $(AURORA_IMAGE_NAME)"

###########################################
# Volto frontend (port 3000, site /volto)
###########################################
.PHONY: volto-install
volto-install:  ## Install the Volto frontend
	$(MAKE) -C "./volto/" install

.PHONY: volto-build
volto-build:  ## Build the Volto frontend
	$(MAKE) -C "./volto/" build

.PHONY: volto-start
volto-start:  ## Start the Volto frontend on port 3000
	$(MAKE) -C "./volto/" start

.PHONY: volto-test
volto-test:  ## Test the Volto add-on and videos-core
	@echo "Test Volto"
	$(MAKE) -C "./volto/" ci-test

###########################################
# Aurora frontend (port 3100, site /aurora)
###########################################
.PHONY: aurora-install
aurora-install:  ## Install the Aurora frontend
	$(MAKE) -C "./aurora/" install

.PHONY: aurora-build
aurora-build:  ## Build the Aurora frontend
	$(MAKE) -C "./aurora/" build

.PHONY: aurora-start
aurora-start:  ## Start the Aurora frontend on port 3100
	$(MAKE) -C "./aurora/" start

.PHONY: aurora-test
aurora-test:  ## Test the Aurora add-on
	@echo "Test Aurora"
	$(MAKE) -C "./aurora/" ci-test

###########################################
# Backend
###########################################
.PHONY: backend-install
backend-install:  ## Create virtualenv and install Plone
	$(MAKE) -C "./backend/" install
	$(MAKE) backend-create-site

.PHONY: backend-build
backend-build:  ## Build Backend
	$(MAKE) -C "./backend/" install

.PHONY: backend-create-site
backend-create-site: ## Create the volto and aurora Plone sites with their example content
	$(MAKE) -C "./backend/" create-site

.PHONY: backend-update-example-content
backend-update-example-content: ## Export example content inside package
	$(MAKE) -C "./backend/" update-example-content

.PHONY: backend-start
backend-start: ## Start Plone Backend
	$(MAKE) -C "./backend/" start

.PHONY: backend-test
backend-test:  ## Test backend codebase
	@echo "Test backend"
	$(MAKE) -C "./backend/" test

###########################################
# Environment
###########################################
.PHONY: install
install:  ## Install
	@echo "Install Backend & Frontends"
	$(MAKE) backend-install
	$(MAKE) volto-install
	$(MAKE) aurora-install

.PHONY: clean
clean:  ## Clean installation
	@echo "Clean installation"
	$(MAKE) -C "./backend/" clean
	$(MAKE) -C "./volto/" clean

###########################################
# QA
###########################################
.PHONY: format
format:  ## Format codebase
	@echo "Format the codebase"
	$(MAKE) -C "./backend/" format
	$(MAKE) -C "./volto/" format
	$(MAKE) -C "./aurora/" format

.PHONY: lint
lint:  ## Lint codebase
	@echo "Lint the codebase"
	$(MAKE) -C "./backend/" lint
	$(MAKE) -C "./volto/" lint
	$(MAKE) -C "./aurora/" lint

.PHONY: check
check:  format lint ## Lint and Format codebase

###########################################
# i18n
###########################################
.PHONY: i18n
i18n:  ## Update locales
	@echo "Update locales"
	$(MAKE) -C "./backend/" i18n
	$(MAKE) -C "./volto/" i18n
	$(MAKE) -C "./aurora/" i18n

###########################################
# Testing
###########################################
.PHONY: test
test:  backend-test volto-test aurora-test ## Test codebase

###########################################
# Container images
###########################################
.PHONY: build-images
build-images:  ## Build container images
	@echo "Build"
	$(MAKE) -C "./backend/" build-image
	$(MAKE) -C "./volto/" build-image
	$(MAKE) -C "./aurora/" build-image

###########################################
# Local Stack
###########################################
.PHONY: stack-create-site
stack-create-site:  ## Local Stack: Create a new site
	@echo "Create a new site in the local Docker stack"
	@echo "(Stack must not be running already.)"
	@$(COMPOSE) run backend ./docker-entrypoint.sh create-site

.PHONY: stack-build
stack-build:  ## Local Stack: Build the images from this checkout
	@echo "Build the images of the local Docker stack"
	@$(COMPOSE) build

.PHONY: stack-start
stack-start:  ## Local Stack: Start Services, with the released images (built if missing)
	@echo "Start local Docker stack"
	@$(COMPOSE) up -d
ifneq (,$(filter volto,$(STACK_PROFILES)))
	@echo "Now visit: http://$(STACK_VOLTO_HOSTNAME)"
endif
ifneq (,$(filter aurora,$(STACK_PROFILES)))
	@echo "Now visit: http://$(STACK_AURORA_HOSTNAME)"
endif

.PHONY: stack-status
stack-status:  ## Local Stack: Check Status
	@echo "Check the status of the local Docker stack"
	@$(COMPOSE) ps

.PHONY: stack-stop
stack-stop:  ##  Local Stack: Stop Services
	@echo "Stop local Docker stack"
	@$(COMPOSE) stop

.PHONY: stack-rm
stack-rm:  ## Local Stack: Remove Services and Volumes
	@echo "Remove local Docker stack"
	@$(COMPOSE) down
	@echo "Remove local volume data"
	@docker volume rm $(PROJECT_NAME)_vol-site-data

###########################################
# Acceptance
###########################################
# Both frontends run their acceptance tests against the same acceptance
# backend, on port 55001.
.PHONY: acceptance-backend-start
acceptance-backend-start: ## Start the acceptance backend on port 55001
	@echo "Start acceptance backend"
	$(MAKE) -C "./backend/" acceptance-backend-start

.PHONY: acceptance-volto-dev-start
acceptance-volto-dev-start: ## Start the Volto frontend for acceptance tests
	@echo "Start acceptance Volto frontend"
	$(MAKE) -C "./volto/" acceptance-frontend-dev-start

.PHONY: acceptance-volto-test
acceptance-volto-test: ## Start the Volto acceptance tests (Cypress) in interactive mode
	@echo "Start Volto acceptance tests in interactive mode"
	$(MAKE) -C "./volto/" acceptance-test

.PHONY: acceptance-aurora-dev-start
acceptance-aurora-dev-start: ## Start the Aurora frontend for acceptance tests
	@echo "Start acceptance Aurora frontend"
	$(MAKE) -C "./aurora/" acceptance-frontend-dev-start

.PHONY: acceptance-aurora-test
acceptance-aurora-test: ## Start the Aurora acceptance tests (Playwright) in interactive mode
	@echo "Start Aurora acceptance tests in interactive mode"
	$(MAKE) -C "./aurora/" acceptance-test

# Build Docker images
.PHONY: acceptance-frontend-image-build
acceptance-frontend-image-build:
	@echo "Build acceptance frontend image"
	@docker build . -t $(VOLTO_IMAGE_NAME):acceptance -f volto/Dockerfile --build-arg VOLTO_VERSION=$(VOLTO_VERSION)

.PHONY: acceptance-backend-image-build
acceptance-backend-image-build:
	@echo "Build acceptance backend image"
	@docker build . -t $(BACKEND_IMAGE_NAME):acceptance -f backend/Dockerfile.acceptance --build-arg PLONE_VERSION=$(PLONE_VERSION)

.PHONY: acceptance-images-build
acceptance-images-build: ## Build Acceptance frontend/backend images
	$(MAKE) acceptance-backend-image-build
	$(MAKE) acceptance-frontend-image-build

.PHONY: acceptance-frontend-container-start
acceptance-frontend-container-start:
	@echo "Start acceptance frontend"
	@docker run --rm -p 3000:3000 --name $(IMAGE_NAME_PREFIX)-frontend-acceptance --link $(IMAGE_NAME_PREFIX)-backend-acceptance:backend -e RAZZLE_API_PATH=http://localhost:55001/plone -e RAZZLE_INTERNAL_API_PATH=http://backend:55001/plone -d $(VOLTO_IMAGE_NAME):acceptance

.PHONY: acceptance-backend-container-start
acceptance-backend-container-start:
	@echo "Start acceptance backend"
	@docker run --rm -p 55001:55001 --name $(IMAGE_NAME_PREFIX)-backend-acceptance -d $(BACKEND_IMAGE_NAME):acceptance

.PHONY: acceptance-containers-start
acceptance-containers-start: ## Start Acceptance containers
	$(MAKE) acceptance-backend-container-start
	$(MAKE) acceptance-frontend-container-start

.PHONY: acceptance-containers-stop
acceptance-containers-stop: ## Stop Acceptance containers
	@echo "Stop acceptance containers"
	@docker stop $(IMAGE_NAME_PREFIX)-frontend-acceptance
	@docker stop $(IMAGE_NAME_PREFIX)-backend-acceptance

.PHONY: ci-acceptance-test
ci-acceptance-test:
	@echo "Run acceptance tests in CI mode"
	$(MAKE) acceptance-containers-start
	pnpm dlx wait-on --httpTimeout 20000 http-get://localhost:55001/plone http://localhost:3000
	$(MAKE) -C "./volto/" ci-acceptance-test
	$(MAKE) acceptance-containers-stop

############################################
# Storybook
############################################
# The Aurora app's Storybook shows the Volto app's as a reference: one
# Storybook for the core and both add-ons. Each builds with its own app's
# Storybook, bundler and React. See "Working on this Storybook" in its guides.
STORYBOOK_BUILD_DIR := $(CURRENT_DIR)/.storybook-build
VOLTO_STORYBOOK_PORT := 6006

.PHONY: storybook-start
storybook-start: ## Start the Storybooks of both apps, and open the Aurora app's, on port 6106, which shows the Volto app's
	@echo "$(GREEN)==> Start the Volto app's Storybook, then the Aurora app's$(RESET)"
	trap 'kill $$(jobs -p) 2> /dev/null || true' EXIT
	$(MAKE) -C "./volto/" storybook-start STORYBOOK_ARGS="--ci --no-open" > /dev/null &
	# The Aurora app's Storybook checks its reference when it starts.
	echo "Waiting for the Volto app's Storybook on port $(VOLTO_STORYBOOK_PORT)"
	timeout 900 bash -c 'until curl -sf http://localhost:$(VOLTO_STORYBOOK_PORT)/index.json > /dev/null; do sleep 3; done'
	VOLTO_STORYBOOK_URL=http://localhost:$(VOLTO_STORYBOOK_PORT) $(MAKE) -C "./aurora/" storybook-start

.PHONY: storybook-build
storybook-build: ## Build the Storybooks of both apps, composed, in .storybook-build
	@echo "$(GREEN)==> Build the Storybooks of both apps$(RESET)"
	rm -rf $(STORYBOOK_BUILD_DIR)
	VOLTO_STORYBOOK_URL=./volto $(MAKE) -C "./aurora/" storybook-build STORYBOOK_BUILD_DIR=$(STORYBOOK_BUILD_DIR)
	$(MAKE) -C "./volto/" storybook-build STORYBOOK_BUILD_DIR=$(STORYBOOK_BUILD_DIR)/volto

.PHONY: storybook-test
storybook-test: ## Test every story of both Storybooks, built in .storybook-build: render, play function, accessibility
	$(MAKE) -C "./aurora/" storybook-test STORYBOOK_BUILD_DIR=$(STORYBOOK_BUILD_DIR)

############################################
# Documentation
############################################

.PHONY: docs-install
docs-install: ## Install the documentation's requirements, in the backend's virtual environment
	@make -C ./docs install

.PHONY: docs-screenshots
docs-screenshots: ## Capture the documentation's screenshots; needs the backend, Volto and Aurora running
	uv run --script docs/scripts/capture_screenshots.py

.PHONY: docs-html
docs-html: ## Build HTML documentation
	@make -C ./docs html

.PHONY: docs-livehtml
docs-livehtml: ## Build documentation and serve it
	@make -C ./docs livehtml

.PHONY: docs-vale
docs-vale: ## Run vale on the documentation
	@make -C ./docs vale

.PHONY: docs-linkcheckbroken
docs-linkcheckbroken: ## Run checks for broken links
	@make -C ./docs linkcheckbroken

.PHONY: docs-test
docs-test: ## Run tests on the documentation
	@make -C ./docs test

# Build the site and publish it to the repository root (served by GitHub Pages).
#
#   make          build + deploy
#   make build    only build into dist/
#   make deploy   only move an existing dist/ to the root

DIST := dist
ROOT := ..

.DEFAULT_GOAL := all
.PHONY: all build deploy

all: build
	$(MAKE) deploy

build:
	pnpm build

# Root assets/ only holds build output with hashed names, so it is replaced
# to avoid piling up old files. 404.html is a copy of index.html so that
# vue-router URLs work on GitHub Pages.
deploy:
	@test -f $(DIST)/index.html && test -d $(DIST)/assets || { echo "No build in $(DIST)/, run 'make build' first"; exit 1; }
	rm -rf $(ROOT)/assets
	mv $(DIST)/* $(ROOT)/
	cp $(ROOT)/index.html $(ROOT)/404.html


dev:
	pnpm dev
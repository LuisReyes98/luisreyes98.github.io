# Builds the resume HTML files from their Markdown sources.
# Run from this folder (cd resume):
#
#   make       both versions
#   make es    only resume.html (Spanish, source of truth)
#   make en    only resume.en.html (English translation)
MARKDOWN_IT := npx --yes markdown-it@14.1.0

.DEFAULT_GOAL := all
.PHONY: all es en
.DELETE_ON_ERROR:

all: es en
es: resume.html
en: resume.en.html

resume.html: resume.md head.html Makefile
	$(MARKDOWN_IT) resume.md > .body.tmp
	{ cat head.html .body.tmp; printf '</body>\n</html>\n'; } > $@
	rm -f .body.tmp

# Same head as the Spanish version, with the language and file names swapped.
resume.en.html: resume.en.md head.html Makefile
	$(MARKDOWN_IT) resume.en.md > .body.en.tmp
	{ sed -e 's/lang="es"/lang="en"/' -e 's/resume\.md/resume.en.md/; s/resume\.html/resume.en.html/' head.html; \
	  cat .body.en.tmp; printf '</body>\n</html>\n'; } > $@
	rm -f .body.en.tmp

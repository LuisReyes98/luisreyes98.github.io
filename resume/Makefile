# Builds resume.html from resume.md. Usage: make -C resume
MARKDOWN_IT := npx --yes markdown-it@14.1.0

resume.html: resume.md head.html Makefile
	$(MARKDOWN_IT) resume.md > .body.tmp
	{ cat head.html .body.tmp; printf '</body>\n</html>\n'; } > $@
	rm -f .body.tmp

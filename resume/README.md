# Resume

| File | Language | Role |
| --- | --- | --- |
| `resume.md` | Spanish | **Source of truth** |
| `resume.en.md` | English | Translation of `resume.md` |
| `resume.html`, `resume.en.html` | | Generated, do not edit by hand |

**The Spanish version (`resume.md`) is always the source of truth.** If the two
versions differ, the Spanish one is correct and the English one must be fixed to
match it.

## Updating

1. Edit `resume.md`.
2. Apply the same change to `resume.en.md`. The translation is manual: `make`
   only converts Markdown to HTML, it does not translate.
3. Rebuild the HTML (needs Node.js, for `npx`):

```sh
cd resume
make       # both versions
make es    # only resume.html
make en    # only resume.en.html
```

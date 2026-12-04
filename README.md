# jonwill8.github.io

Personal site of Jonathan Williams, served by GitHub Pages as plain static files (`.nojekyll`, no build step).

| Page | File |
| --- | --- |
| Home (bio, news, fun teaser, selected publications) | `index.html` |
| Publications | `papers/index.html` |
| Fun | `fun/index.html` |
| CV (redirects to the PDF) | `cv/index.html` → `assets/files/cv.pdf` |

Shared styles and behaviour live in `assets/site.css` and `assets/site.js`. Images and video are in `assets/img/`.

## Common updates

- **News:** add an `<li>` at the top of the `.log` list in `index.html`. Year dividers are added automatically.
- **New paper:** add a `<li class="pub">` to `papers/index.html` (and to "Selected publications" in `index.html` if it should be featured).
- **New CV:** replace `assets/files/cv.pdf`.
- **Fun:** add a `.fun-card` to `fun/index.html`. Strip location metadata from phone photos before adding them.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

# community-forum

The 75ocial board, as a static site. Hand-written HTML, CSS and one small
JavaScript file. No framework, no webfonts, no third-party requests, no
cookies, no `localStorage`.

Live: <https://75ocial.github.io/community-forum/>

## Pages

| File | Purpose |
|---|---|
| `index.html` | Forum front page: latest topics, sections, sidebar |
| `categories.html` | Every section with all of its threads |
| `thread.html?id=N` | One thread; free threads link to GitHub, paid ones explain the gate |
| `create-thread.html` | Composer - opens GitHub or your mail app, stores nothing |
| `blog.html` | Longer posts on architecture, research and privacy |
| `shop.html` | Catalogue: membership, field manual, free dataset |
| `login.html` | Membership tiers (there is no login form) |
| `admin.html` | Moderation policy and links to the GitHub queue |
| `css/style.css` | The whole design system |
| `js/app.js` | Static data and rendering |

## The privacy model

- **No account on this site.** There is no password field, no session, no
  cookie and no user database. GitHub is the identity layer for posting.
- **No browser storage.** `js/app.js` never calls `localStorage`,
  `sessionStorage` or `document.cookie`, and makes no network requests.
- **No third-party assets.** Fonts are system fonts; the favicon is an inline
  data URI; scripts and styles are local.
- **Paid content is not hidden here.** Static HTML cannot enforce paid access,
  so the paid threads live in a private GitHub repository. Payment is handled
  by an external provider; access is a GitHub team invite.
- **The composer is local.** It builds a GitHub issue URL or a `mailto:` draft
  from what you typed. Nothing is sent until you choose one of those.

Every page sets a Content-Security-Policy meta tag and uses no inline script
or event handlers.

## Shop

Products are defined in the `BOARD.shop` array in `js/app.js`. Set a product's
`checkout` to a real external checkout URL when the store is live; until then
the card renders a disabled "Checkout soon" state rather than a fake Buy
button. The site itself must never process a payment.

## Local preview

```sh
python -m http.server 8000
# http://localhost:8000/
```

## Deploy

GitHub Pages serves the `main` branch root. Push to `main`; Pages rebuilds.

## Licence

MIT.

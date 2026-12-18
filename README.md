# shekinaheurope.org

The website of **Shekinah Media Europe**, a Catholic media mission in Europe (registered charity no. 1189711). It is
a static site built with [Astro](https://astro.build) and published by GitHub Pages at https://shekinaheurope.org.

## Run it locally

You need Node.js 22.23 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # builds the site into dist/
npm run preview   # serves dist/ to check the production build
```

## Common updates

Most content lives in one file, `src/data/site.ts`:

- **Featured videos:** add an entry to `featuredVideos`, newest first, using the ID from the YouTube link
  (`https://youtu.be/<ID>`). The home page shows the first video plus three chosen in `src/pages/index.astro`.
- **YouTube series:** add an entry to `playlists`, using the `list=` ID and the ID of one video for the thumbnail.
- **Social accounts:** add them to `socials`. Only add accounts the charity has confirmed are its own.
- **Bank, PayPal, Donorbox and Gift Aid details** are in `bank` and `donateLinks`.

The pages are in `src/pages/`, the shared header and footer in `src/components/`, and the styles in
`src/styles/global.css`.

## Publishing

Every push to `master` builds and publishes the site through `.github/workflows/deploy.yml`. In the repository
settings, under **Pages**, the source must be set to **GitHub Actions**.

## Images

- `src/assets/images/pope-leo-xiv.jpg`: Pope Leo XIV at a general audience, 25 March 2026. Photo by the Estonian
  Foreign Ministry, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Paavst_Leo_XIV_audients_25.03.2026_(cropped).jpg),
  cropped. The credit must stay next to the photo wherever it is used.
- `src/assets/images/pope-leo-xiv-hero.jpg`: Pope Leo XIV at the Vatican, October 2025, beside Jesus at the top of
  the home page. Photo by the Presidencia de Guatemala, public domain, via
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Presidente_Bernardo_Ar%C3%A9valo_sostiene_reuni%C3%B3n_con_el_Papa_Le%C3%B3n_XIV_en_el_Vaticano._20251011_-_54852216516.jpg),
  cropped.
- `src/assets/images/jesus.jpg`: the Sacred Heart of Jesus at the top of the home page, an AI-generated painting made
  for this site.
- The other photographs in `src/assets/images/` are AI-generated illustrations made for this site. They show no
  real people or places.
- The logo mark in `src/assets/brand/` is cut out of the charity's existing logo.

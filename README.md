# Bobolink Construction

This Jekyll project serves the Bobolink Construction website, including the dark editorial design, photographs, field notes, galleries and direct contact information. The dedicated catio website now lives at https://eugenecatio.com/. Bootstrap 5.3.6 remains CDN-hosted, with no Node.js or npm build required.

## Local development (macOS)

Install a current supported Ruby and Bundler. If you use Homebrew:

```sh
brew install ruby
```

Follow Homebrew's printed PATH instructions so your shell uses the installed Ruby rather than macOS's system Ruby. Verify `ruby -v` and `bundle -v`. If Bundler is missing, run `gem install bundler` using the installed Ruby (not sudo).

Open Terminal in the local GitHub repository folder.

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open http://localhost:4000/ for the main site and http://localhost:4000/catios/ to test the redirect to Eugene Catio. Edit the source files; Jekyll rebuilds them when you save. Restart the server after changing `_config.yml` or gem dependencies. Do not edit the generated `_site/` folder.

For a production build:

```sh
JEKYLL_ENV=production bundle exec jekyll build
python3 script/check-site.py _site
```

The Gemfile uses the GitHub Pages gem to keep local dependencies aligned with the Pages-supported Jekyll stack. Ruby and Bundler must be installed separately. The Bootstrap CDN requires an internet connection for its styles and scripts.

## Editing the source

The HTML templates, stylesheets, JavaScript, and sitemap use tabs for indentation and readable line breaks. YAML configuration and front matter use spaces, as required by YAML. Python uses four spaces. The included .editorconfig preserves these settings in compatible editors. Copy or commit the source files, not generated output.

## Project structure

- `_config.yml`: canonical production URL, base path and build settings.
- `_data/business.yml`: business contact information, location and CCB number used by the shared templates.
- `_data/catio_navigation.yml`: legacy catio menu data retained for reference.
- `_layouts/default.html`: HTML document shell.
- `_layouts/main.html`: main construction website.
- `_layouts/catio-redirect.html`: lightweight instant redirects from old catio pages, with a manual link if redirects are disabled.
- `_layouts/catio.html`: legacy catio layout retained for reference.
- `_includes/`: shared main and catio navigation, footers, contact sections, photo dialogs, Bootstrap CDN links, metadata and catio JSON-LD.
- `index.html`: construction homepage content.
- `catios/index.html` and `catio/index.html`: redirects to the Eugene Catio homepage.
- `catios/window-catios/index.html`, `catios/patio-catios/index.html`, `catios/behavior-first-design/index.html`, `catios/projects/index.html`, `catios/planning-and-cost/index.html`: permanent-intent redirects to the corresponding pages on Eugene Catio.
- `css/`, `js/`, `images/` and `catios/assets/`: existing styling, scripts and real photographs. Keep `/css/style.css` and `/catios/assets/images/bobolink-emblem.webp` available, as Eugene Catio uses these shared resources.
- `sitemap.xml` and `robots.txt`: generated from page metadata and the canonical domain.
- `script/check-site.py`: dependency-free check of a production build's internal links, image references, canonical URLs, legacy redirects, JSON-LD and sitemap.

Each page has YAML front matter at the top. Edit the main page body to change the construction website, and edit shared includes to reuse components. Develop new catio content in the separate Eugene Catio repository. Keep legacy BB catio redirect pages available and excluded from the BB sitemap (`sitemap: false`). Set `sitemap: true` only for canonical BB pages.

## Publishing and maintaining the site

1. Create a review branch before changing production.
2. Test the Jekyll build and run `python3 script/check-site.py _site`.
3. Merge the reviewed change into `main`; GitHub Pages publishes from the repository root.
4. Wait for deployment. Check the BB homepage, mobile navigation, galleries, and contact links. Follow every old catio address to ensure it goes to the matching Eugene Catio page.

The construction site's canonical domain is `https://bobolinkbuilds.com`. The dedicated catio canonical domain is `https://eugenecatio.com`. GitHub Pages uses static HTML, so the migration uses instant meta refresh plus a canonical link and a manual fallback link, rather than an HTTP 301 status.

## Analytics

Google Analytics 4 uses the `google_analytics_id` in `_config.yml` and the shared `_includes/analytics.html` template. It loads only in production builds on the public Bobolink domain, not on localhost or the legacy catio redirects. Advertising signals and ad personalization are disabled in the tag. The `contact_click` event records email, phone or text link clicks using the `contact_method` parameter; it indicates contact intent, not a completed call or email. After publishing, open the public site and verify traffic in GA4 Realtime. A separate property and measurement ID are used for Eugene Catio.

## SEO and content notes

The original detailed catio guide and its linked feline welfare and wildlife references are maintained on Eugene Catio. The BB homepage retains its brief catio specialty introduction and links there directly. Old BB catio URLs point to their equivalent EC URLs through instant redirects and matching canonicals; the BB sitemap lists only canonical BB pages. Submit the appropriate sitemap for each domain in Google Search Console and monitor indexing after publication. No guarantee of search ranking is implied.

The office build-out remains described as in progress rather than certified complete. The approved project documents govern its construction. The crawlspace copy avoids a fixed energy-savings promise. Relevant references:

- UL Solutions, Firestopping, Joint Protection and Perimeter Fire Containment: https://www.ul.com/services/firestopping-joint-protection-and-perimeter-fire-containment-testing
- U.S. Access Board, Accessible Routes: https://www.access-board.gov/guidelines-and-standards/buildings-and-sites/about-the-ada-standards/guide-to-the-ada-standards/chapter-4-accessible-routes/
- U.S. DOE, Unvented, Conditioned Crawlspaces: https://www.energy.gov/cmei/buildings/articles/unvented-conditioned-crawlspaces-building-america-top-innovation
- U.S. DOE, Crawlspace Capillary Break: https://bsesc.energy.gov/energy-basics/crawlspace-capillary-break-crawlspace-floors

Before publishing, confirm your current project status, contact details, CCB number and live domain. No form service or backend is required.

Official GitHub Pages local testing guide: https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll

# Bobolink Construction + Bobolink Catios

This Jekyll project replaces the previous static-only package. It preserves the original main site and all six catio pages, photos, responsive WebP image sets, dark editorial theme, field notes, photo enlargement and direct email and phone contact. Bootstrap 5.3.6 remains CDN-hosted, with no Node.js or npm build required.

## Local development (macOS)

Install a current supported Ruby and Bundler. If you use Homebrew:

```sh
brew install ruby
```

Follow Homebrew's printed PATH instructions so your shell uses the installed Ruby rather than macOS's system Ruby. Verify `ruby -v` and `bundle -v`. If Bundler is missing, run `gem install bundler` using the installed Ruby (not sudo).

Extract the ZIP and open Terminal in the extracted project folder.

```sh
bundle install
bundle exec jekyll serve --livereload
```

Open http://localhost:4000/ for the main site and http://localhost:4000/catios/ for the dedicated catio site. Edit the source files; Jekyll rebuilds them when you save. Restart the server after changing `_config.yml` or gem dependencies. Do not edit the generated `_site/` folder.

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
- `_data/catio_navigation.yml`: catio menu links and labels.
- `_layouts/default.html`: HTML document shell.
- `_layouts/main.html` and `_layouts/catio.html`: the two page families.
- `_includes/`: shared main and catio navigation, footers, contact sections, photo dialogs, Bootstrap CDN links, metadata and catio JSON-LD.
- `index.html`: construction homepage content.
- `catios/index.html`: dedicated catio homepage.
- `catios/window-catios/index.html`, `catios/patio-catios/index.html`, `catios/behavior-first-design/index.html`, `catios/projects/index.html`, `catios/planning-and-cost/index.html`: individual content pages and their front matter.
- `css/`, `js/`, `images/` and `catios/assets/`: existing styling, scripts and real photographs.
- `sitemap.xml` and `robots.txt`: generated from page metadata and the canonical domain.
- `script/check-site.py`: dependency-free check of a production build's internal links, image references, canonical URLs, JSON-LD and sitemap.

Each page has YAML front matter at the top. Edit its body to change page-specific content. Edit a shared include once to change every page that uses it. To add a catio page, create a directory with an index.html containing front matter like an existing catio page, give it a unique permalink, title, description, sharing image and service_name, then add the URL to the navigation data if appropriate. Set sitemap: true to include it in the generated sitemap.

## Move the existing GitHub Pages site to Jekyll

1. Back up or commit the current repository before changing it. If the live site has edits beyond the prior saved package, merge them before replacing files.
2. Extract the ZIP. Copy the contents of the extracted project folder into the existing repository's publishing directory, not the enclosing ZIP folder. Keep the existing CNAME file if there is one.
3. **Delete the old .nojekyll file from the repository.** It is not included in this package, and leaving an old copy would disable Jekyll processing for branch publishing.
4. Commit and push the Jekyll sources, including directories whose names start with an underscore. Do not commit `_site/`.
5. In the repository Settings > Pages, confirm that the publishing source is set to Deploy from a branch and points to the branch and folder containing this source. If you already use a custom GitHub Actions workflow, adapt that workflow to build Jekyll instead of uploading the raw source.
6. Wait for the Pages deployment to complete. Review all seven live pages, mobile navigation, galleries, contact links and sitemap.

The package assumes the canonical production domain remains `https://bobolinkbuilds.com` and the catio site remains at `/catios/`. The configuration can be changed in `_config.yml` if you move the project. An alternate domain such as bobolinkcatios.com can redirect to the canonical catio homepage; do not serve duplicate indexable versions at both domains without a considered domain migration.

## SEO and content notes

The original catio guide and its linked feline welfare and wildlife references are preserved. Titles, descriptions, sharing metadata, canonical tags and structured data are generated from page front matter and shared business information. The sitemap lists each page with sitemap: true. Submit the production sitemap in Google Search Console and verify indexing after publication. No guarantee of search ranking is implied.

The office build-out remains described as in progress rather than certified complete. The approved project documents govern its construction. The crawlspace copy avoids a fixed energy-savings promise. Relevant references:

- UL Solutions, Firestopping, Joint Protection and Perimeter Fire Containment: https://www.ul.com/services/firestopping-joint-protection-and-perimeter-fire-containment-testing
- U.S. Access Board, Accessible Routes: https://www.access-board.gov/guidelines-and-standards/buildings-and-sites/about-the-ada-standards/guide-to-the-ada-standards/chapter-4-accessible-routes/
- U.S. DOE, Unvented, Conditioned Crawlspaces: https://www.energy.gov/cmei/buildings/articles/unvented-conditioned-crawlspaces-building-america-top-innovation
- U.S. DOE, Crawlspace Capillary Break: https://bsesc.energy.gov/energy-basics/crawlspace-capillary-break-crawlspace-floors

Before publishing, confirm your current project status, contact details, CCB number and live domain. No form service or backend is required.

Official GitHub Pages local testing guide: https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll

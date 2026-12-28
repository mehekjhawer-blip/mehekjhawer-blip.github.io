# Mehek’s portfolio

A static, editable portfolio with discipline pages, project case studies, an archive, experience, competitions, achievements, small works, a skills overview and a résumé page.

## Open the site

Double-click **index.html**. The site works directly in a modern browser and does not require installation or a build step.

For a local web address, run this command from the portfolio folder if Python is installed.

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Edit without code

1. Open **editor.html** in your browser.
2. Choose a section and expand an item to edit it. Use the add, move and remove buttons to manage entries and links.
3. Select **Download content file** when finished.
4. Replace **data/portfolio.js** with the downloaded `portfolio.js`. If your browser adds a number to the filename, rename it to `portfolio.js` first.
5. Refresh **index.html** to see the changes.

**Save draft locally** keeps a draft in that browser when storage is available. It does not update the website. Restore the draft from the banner when reopening the editor. Download the content file to keep a portable copy.

The editor is also included in the published files. It runs entirely in the visitor’s browser and cannot change the hosted site. You may keep `editor.html`, `assets/editor.js` and `assets/editor.css` out of the published copy if you prefer.

## Add links and files

- Add links to your profile, individual coding platforms, projects, papers, patents, competitions and achievements using the editor.
- Put PDFs, screenshots and other public files in **assets/**. Enter a path such as `assets/resume.pdf` or `assets/dashboard.png` in the appropriate field.
- Use the résumé PDF field to enable the résumé download link.
- Add a cover image and description to a project for a more personal preview.
- Use a discipline’s groups for records such as papers, patents, space milestones or contest notes.
- The sample coding links lead to platform homepages. Add your own profile URLs to the relevant entries.

## Edit the content file directly

All public text and links live in **data/portfolio.js**. The file is also compatible with a plain text editor. Keep IDs unique and stable so shared page links continue to work.

A group entry can look like this.

```js
{
  title: "Paper title",
  date: "2026",
  description: "A short description of the work and your contribution.",
  links: [
    { label: "Read paper", url: "https://example.com/paper" },
    { label: "Poster", url: "assets/poster.pdf" }
  ]
}
```

Project objects have an `id`, a `discipline` matching a discipline ID, a `title`, a `summary`, and optional `context`, `status`, `tools`, `sections`, `links`, `image`, `imageAlt` and `featured` fields. Each case-study section can contain `title`, `description` and `links`.

## Publish on GitHub Pages

1. Create a repository named `YOUR-USERNAME.github.io` for a site at `https://YOUR-USERNAME.github.io`. A regular repository also works for a project site.
2. Upload the **contents** of this folder to the repository root, including **index.html**, **assets/**, **data/** and **.nojekyll**.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select your branch and **/(root)**.
4. Save and wait for the Pages deployment. Open the URL shown in Pages settings.

For a domain such as `mehek.tech`, first obtain the domain, then follow [GitHub’s custom domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Domain availability and cost depend on the registrar.

See [GitHub’s Pages quickstart](https://docs.github.com/en/pages/quickstart) for current publishing details.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Public site entry point |
| `editor.html` | Visual content editor |
| `data/portfolio.js` | Editable content |
| `assets/site.css` | Site colors, typography and responsive layout |
| `assets/site.js` | Navigation and page rendering |
| `assets/editor.css`, `assets/editor.js` | Visual editor |
| `assets/orbit.svg` | Original decorative illustration |
| `tools/draw-orbit.py` | Optional illustration generator using Python’s standard library |

The dashboard entry is a draft based on the project name supplied. Add the actual problem, contribution, results and links when ready. Other personal details and achievements have been left blank.

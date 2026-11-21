# Marin Grabovac · Developer portfolio

[Open the portfolio](https://mgrabovac22.github.io/) · [Hrvatska verzija](https://mgrabovac22.github.io/hr.html)

A static Three.js portfolio. The opening desk uses the photograph from Marin’s CV and a synchronized SVG ink reveal. Scrolling moves the camera diagonally along a continuous office floor with localized CV text in the scene. Physical waypoints open the public profiles, repository, or CV. The text view offers the same content in HTML.

## Run locally

Requires Node.js 22.12+ on the Node 22 release line.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Edit the profile

Edit [portfolio.json](portfolio.json) for English or [portfolio_hr.json](portfolio_hr.json) for Croatian. Both files use the same format. The homepage, 3D office and driving game fetch the file for the selected language. For content changes, commit the edited JSON to `main`. The interactive site picks it up after GitHub Pages publishes it.

- Update `profile.about` in the relevant file for the About stop. The name and links are under `profile`.
- Add work, studies, projects or skill groups under `experience`, `education`, `projects` and `skills`. Each entry adds a stop in array order. The office creates the scene and splits long entries into consecutive panels. The driving game adds a sign for each entry and offers the full text through **Read entry**. On Apex Circuit and Beach Rally, large collections continue on the next lap.
- Add a standalone information panel under `panels`. Set `section` to `about`, `career`, `education`, `projects`, `qualifications` or `contact`. New panels follow the existing entries in that section.
- Keep IDs unique and use lowercase letters, numbers or hyphens. Use the same ID in both files to link to the same project when switching languages. A Croatian project with the ID `my-project` is available at `hr.html#my-project`, even when it is first in its section.
- Use `homepage.featuredProjects` for the project IDs shown on the laptop and `homepage.technologies` for its technology badges. The `copy` section holds the interface labels and animated welcome text for that language.
- To replace the portrait or CV, update `profile.portrait.image` or `profile.cv.file` with a relative path such as `art/marin-portrait.webp` or `files/Marin-Grabovac-CV.pdf`. Keep the asset in the matching `public/` directory for builds and in the root `art/` or `files/` directory for immediate deployment. The pen traces `public/art/portrait.svg`.
- To refresh the fallback HTML used by search crawlers and visitors when the JSON cannot load, run `npm run export:pages` and commit the generated output as well.

Add an object like this to the `projects` array in `portfolio_hr.json`.

```json
{
  "id": "my-project",
  "name": "Moj projekt",
  "stack": ["TypeScript", "Vite"],
  "type": "Web aplikacija",
  "description": "Kratak opis onoga što projekt radi."
}
```

Use `website` for a single link or `links` for an array of `{ "label": "Documentation", "href": "https://example.com" }` entries. Use `points` for a list of contributions and `stack` for tags. For a separate panel, use the same fields with a `title` and a `section`. The animated business card reads `profile.name` and `profile.role` from the current language file.

## Deploy to GitHub Pages

The site publishes from the root of `main`. For code changes, run `npm run export:pages`, then commit the source and generated root `index.html`, `hr.html`, `drive.html`, `site-assets/`, `art/`, `files/` and `legal/` outputs, including generated file deletions. Push to `main`.

The geometry is procedural. The extruded chapter lettering uses a subset of [Helvetiker Bold from Three.js r179](https://github.com/mrdoob/three.js/blob/r179/examples/fonts/helvetiker_bold.typeface.json). Its original license is retained in the font data. The other dependency licenses are in `public/legal/`.

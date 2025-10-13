# External Asset Sourcing

The development environment for this repository does not have access to external network resources. As a result, assets that are hosted on services such as Google Drive cannot be fetched automatically during a task.

If you have been provided a download link (for example, `https://drive.google.com/drive/folders/1YWx89FEk3kkUMdzX9GpEBWQZDWupQ14f`), please download the files manually and place them under the appropriate directory within `public/` before running the app locally. You can then commit the new files so that they are available to the application.

Once the assets are available locally, update the relevant entries in `app/gallery/page.tsx` so that the `avatar` and `src` values point to the new filenames.

| Asset | Target Directory | Notes |
| --- | --- | --- |
| TEDx story avatar | `public/famous/` | Replace `/famous/tedx-logo.svg` or add a new file if a photographic thumbnail is preferred. |
| TEDx gallery imagery | `public/` | Ensure the filenames referenced in `galleryImages` exist in `public/`. |

> **Tip:** After adding new files, run `npm run lint` to confirm the app still passes linting before committing your changes.

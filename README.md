# Portfolio

## Local portfolio editor

Open the portfolio and triple-click **Scroll to explore** to open the editor in a new tab. The editor can update the hero/about copy, profile links, projects and their preview styles, mark projects as in progress, add multiple project links, choose local project images, edit the focus section introduction and cards, manage achievements, and change the LinkedIn proof-link sentence below the credentials list. The proof sentence links to the LinkedIn URL configured under Profile links. Changes are saved in this browser and appear in the portfolio when it is opened from the same site in the same browser.

Use the moon/sun button in the navigation or editor header to switch between light and dark themes. Your theme choice is saved in this browser and shared by both pages.

## Publishing editor changes

The editor's **Export for deployment** button downloads `portfolio-deployment-data.js` with your current content. Copy that downloaded file into this project folder, replacing the existing `portfolio-deployment-data.js`, then commit/push the change or upload the updated project to Cloudflare Pages. The deployed portfolio will use that content for visitors who have not saved their own local edits.

If your own browser still shows previous local edits after deployment, use **Restore starter content** in the editor to clear that browser's local override and see the deployed content. Theme preference is kept.

This editor is a local convenience, not password protection. It does not publish edits for other visitors or devices. Use **Restore starter content** in the editor to remove local edits.

When testing locally, serve this folder over HTTP so the portfolio and editor share the same browser origin. For example, run `python -m http.server` from the project folder, then open `http://localhost:8000`.

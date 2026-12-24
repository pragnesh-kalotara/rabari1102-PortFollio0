# Publishing a change

**Updated:** 2026-12-24. The site runs as a container on the Hostinger VPS. **Coolify builds and publishes whatever is on `main`**, so merging into `main` is what puts a change online. Nothing else does.

## Before you merge

- [ ] If the content of a page changed, set its `updated` date (`src/seo/routes.js`, `src/data/landing.js` or `src/data/projects.js`). Leave the dates of the other pages alone.
- [ ] Unit tests:

  ```bash
  npm test
  ```

- [ ] The build. It must end with "SEO check passed" and "Security policy check passed":

  ```bash
  npm run build
  ```

- [ ] Browser tests, about three minutes:

  ```bash
  npm run test:e2e
  ```

- [ ] Look at it yourself on `http://localhost:4173`, also in a narrow window:

  ```bash
  npm run preview
  ```

- [ ] Read the open questions in [OWNER-ACTION-REQUIRED.md](OWNER-ACTION-REQUIRED.md) §1 and §2.

GitHub runs the same tests on a pull request and after every push to `main`. **Coolify does not wait for them**, so look at the result before you merge.

## After the merge

[POST-DEPLOYMENT-CHECKLIST.md](POST-DEPLOYMENT-CHECKLIST.md), points 1 to 9.

## Going back

Coolify → the application → **Rollback** → the previous image. There is no database, so this is safe at any time. Then undo the change on `main`, or the next build brings it back.

# Zachariah Magee

Personal site and blog at https://www.zachariahmagee.com.

Use Node 24 and pnpm 11. Run `pnpm install --frozen-lockfile`, then `pnpm dev` to preview or `pnpm build` to validate and build.

## Updating projects

Edit app/projects.json. List only reviewed public details. Use a unique lowercase id, a title, a short summary, a group (Tools I use or VoidLoop), visible set to true and a public HTTPS url or null. The first two entries in each group appear on the homepage. Keep private drafts outside this repository.

Run `pnpm portfolio --check-links ../profile/README.md` to check project links and update only the marked section of your local GitHub profile README. Adjust that path to your separate checkout. Without the file argument, it only validates. The build works offline and checks the catalog structure. Neither command publishes anything.

# Live link
https://adityaudataportfolio.netlify.app/
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Editing content

All site content lives in `src/data/portfolio.json`. Edit that file only; no component changes are needed.

| Section | JSON key | Fields |
|---|---|---|
| Hero / About / Footer | `profile` | `name`, `role`, `birthday`, `address`, `phone`, `email`, `image`, `heroImage`, `resumeUrl`, `about` |
| Social links | `socials` | `name`, `url`, optional `icon` |
| Skills | `skills` | `name`, optional `icon` |
| Experience | `experience` | `company`, `role`, `period`, `location`, `points` (list) |
| Projects | `projects` | `title`, `image`, `description`, `techStack`, `liveLink` (optional), `repo` |
| Education | `education` | `year`, `institution`, `level`, `shortLevel` (mobile, optional), `cgpa` or `percentage` |

Items render in the order they appear in the JSON.

**Images** (`image`, `heroImage`, `icon`): use a file name from `src/img` (for example `"blog.png"`), a full URL, or a path under `public/`. A project with an empty `image` shows a gradient banner.

**Icons**: `skills[].icon` and `socials[].icon` first match a built-in icon key in `src/data/icons.jsx` (for example `java`, `react`, `docker`, `github`, `linkedin`). Otherwise they are treated as an image file name or URL, e.g. `"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg"`. With no match, the item's initials are shown.

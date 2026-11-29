# 👩🏻‍💻 Hello World!

I'm Chris, a tech professional in Seattle.

## 📝 Certifications in Progress

- [Foundational C# with Microsoft](https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/), freeCodeCamp (In Progress)
- [Security+ V8](https://www.comptia.org/en-us/certifications/security/v8/), CompTIA (In Progress)
- [RHCSA EX200](https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam), Red Hat (In Progress)

## 🎓 Earned Certificates

- [Software Development Fundamentals](images/cert_software.png), LinkedIn Learning (Aug 2026)
- [Front End Web Development](images/cert_frontend.png), General Assembly (Apr 2026)

## ⭐️ Selected Builds

[star.shower](https://cgoss-dev.github.io/star-shower/)
  — A browser arcade game with powerups, collision logic, and responsive rendering.
  - Tech: CSS, JS Canvas

## 🌐 Portfolio

- **Home:** `about.me` and a two-column `dev.log` featuring the latest Medium article.
- **Certifications:** `cert.earned` and `cert.queue`, with chapter progress counts that wrap on mobile.
- **Builds:** `dev.exe` and a problem/approach/outcome case study in `dev.case`.

## 🔧 Content Updates

- Update certificate chapters and completed lesson counts in `certifications/queue.json`.
- Medium excerpts are generated from the RSS feed and saved in `devlog/medium-posts.json`. The updater retains the first **10 sentences total**, preserving paragraph boundaries. Change `excerptSentences` in `devlog/update-medium-posts.mjs` to adjust the limit.
- The Medium workflow is scheduled for **Mondays at 08:17 UTC** and can also be triggered manually in GitHub Actions. To refresh locally with Node.js 20 or later, run from the repository root:

  ```sh
  node devlog/update-medium-posts.mjs
  ```

The GitHub heatmap and its scheduled updater have been removed.

## 🧭 Editing Guide

HTML files hold page content, CSS files control appearance, and JavaScript files handle behavior. JSON files hold data; they do not allow comments or trailing commas.

| What you want to change | Where to look |
| --- | --- |
| About text and the Home card layout | `index.html` |
| Earned certificates and their image links | `pages/certifications.html` |
| Courses and chapter progress | `certifications/queue.json` |
| Build image and case-study text | `pages/builds.html` |
| Header buttons and footer text | `components/header.html`, `components/footer.html` |
| Page colors, text sizes, title sizes, and outer spacing | `style.css` |
| Card padding, article image sizing, and paragraph spacing | `card.css` |
| Rainbow hover and keyboard-focus effects | `rainglow.css` |
| Navigation order, display controls, tooltips, and previews | `site.js` |
| Seattle clock and date formatting | `datetime.js` |
| Drawing certificate progress bars | `certifications/queue.js` |
| Displaying the latest saved article | `devlog/articles.js` |
| Fetching articles and choosing excerpt length | `devlog/update-medium-posts.mjs` |
| Background stars and click bursts | `stars.js`, `rainburst.js` |
| Automatic Medium refresh schedule | `.github/workflows/update-medium-posts.yml` |

For certificate progress, `chapter` is the chapter number, `totalLessons` is its section count, and `completedLessons` counts sections already finished. Starting section 1 means zero completed sections. Keep completed counts between zero and the chapter total.

`devlog/medium-posts.json` is generated data: manual edits will be overwritten on the next refresh. Adjust the updater and run it again for lasting changes. Refreshing the browser alone does not fetch new articles from Medium.

CSS settings beginning with `--` are reusable values. The root `--universalSpacing` controls page spacing; the `.card` override controls spacing inside cards. `rem` follows the root text size. For font sizes, `em` scales from the parent text size; for spacing, it follows the element's text size. A media query applies its enclosed rules only at the specified screen widths or preferences.

Use an HTTP preview server when viewing the site locally: opening an HTML file directly can prevent shared headers and JSON data from loading. The site itself has no build step. If an edit appears unchanged, try a hard refresh to reload cached files.

## ☎️ Connect

- Portfolio: [cgoss-dev.github.io/cgoss-dev](https://cgoss-dev.github.io/cgoss-dev/)
- GitHub: [cgoss-dev](https://github.com/cgoss-dev)
- LinkedIn: [Chris Goss](https://www.linkedin.com/in/chrisgoss206)
- Medium: [@chrisiscode](https://medium.com/@chrisiscode)

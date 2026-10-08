# SpendWise

## Project Description

SpendWise is a personal budgeting dashboard. Users set a monthly budget, add and delete expenses, and see their total spending, remaining balance, category cards and budget feedback update instantly. It was built over several weeks, starting with a static HTML/CSS layout and growing into an interactive JavaScript application.

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, custom properties, media queries, dark theme)
- JavaScript (arrays, loops, conditionals, DOM manipulation, events)
- Git and GitHub
- Netlify
- VS Code
- Google Fonts (Inter)

## GitHub Repository

https://github.com/ayaanmohamedsalad86-prog/budget-tracker

## Live Website

**Live Netlify URL:** https://[YOUR-SITE-NAME].netlify.app

## Deployment Process Summary

1. Checked that `index.html`, `style.css` and `script.js` are in the root of the repository and that all file paths are relative.
2. Pushed the project to a public GitHub repository.
3. Signed in to Netlify with GitHub and imported the `budget-tracker` repository, with no build command and the root as the publish directory.
4. Deployed the site and changed the default subdomain to `[YOUR-SITE-NAME]`.
5. Tested continuous deployment by changing the dashboard subtitle, committing and pushing to GitHub. Netlify rebuilt the site automatically and the change appeared on the live site.
6. Tested the live site: styles, scripts, forms, responsive layout and console were all working.

## Challenges Encountered During Deployment

[Write what actually happened to you. Examples if they apply:]
- [Example: The site showed a 404 because index.html was inside a folder. I moved it to the root of the repository.]
- [Example: Styles did not load because the file name capitalization did not match, and Netlify is case-sensitive.]
- [Example: My site name was already taken, so I chose another.]
- [If you had no problems, say that, and describe anything you had to look up or learn.]

## Lessons Learned

- Netlify can deploy straight from GitHub, so every push to `main` updates the live site automatically.
- Static sites need no build step, so the build command and publish directory can stay empty or use the defaults.
- File names and paths must match exactly, including capital letters, because the server is case-sensitive.
- Testing the live site is important, because it can behave differently from the local version.
- [Add one or two lessons in your own words.]
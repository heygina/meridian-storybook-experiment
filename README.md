# Meridian Storybook (experiment)

A Storybook for **Meridian**, Liferay's Clay-based theme, built from the theme source in
[liferay/liferay-meridian](https://github.com/liferay/liferay-meridian). Published to GitHub Pages at
**https://heygina.github.io/meridian-storybook-experiment/** once you follow the steps below.

- **Foundations:** colors, typography, spacing, border radius, icons, and every Style Book token
- **Components:** alerts, badges and labels, breadcrumbs, buttons, cards, dropdowns, forms, list group, modals, navigation, pagination, panels, popovers and tooltips, progress bars, stickers, tables
- **Patterns:** management bar, empty state

---

## 1. Put it on GitHub (about 10 minutes)

You need [Node.js 22](https://nodejs.org) and [Git](https://git-scm.com). In a terminal:

```bash
# 1. Unzip the project and go into it
cd meridian-storybook-experiment

# 2. Install and try it locally (opens http://localhost:6006)
npm install
npm run storybook
```

Then create the repo:

1. Go to **https://github.com/new** (signed in as **heygina**).
2. **Repository name:** `meridian-storybook-experiment`
   (GitHub repo names can't contain spaces or parentheses; the site itself is titled "Meridian Storybook (experiment)".)
3. **Description:** `Meridian Storybook (experiment)`. Choose **Public** (Pages on a private repo needs a paid plan).
4. Leave *Add a README*, *.gitignore* and *license* **unchecked**, then **Create repository**.

Push the project:

```bash
git init -b main
git add .
git commit -m "Meridian Storybook (experiment)"
git remote add origin https://github.com/heygina/meridian-storybook-experiment.git
git push -u origin main
```

## 2. Turn on GitHub Pages

1. In the repo, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The *Deploy Storybook to GitHub Pages* run starts on every push to `main`
   (start the first one with **Run workflow** if it hasn't started).
4. When it's green, the site is at **https://heygina.github.io/meridian-storybook-experiment/**.

## 3. Keep it in sync with Meridian

The theme source is copied into `meridian/` (see `meridian/SOURCE.md` for the commit). When Meridian changes:

```bash
npm run sync:meridian   # pulls the latest liferay/liferay-meridian and rebuilds the CSS
git add meridian && git commit -m "Sync Meridian" && git push
```

`npm run build:meridian` compiles, into `public/meridian/`:

- `clay.css`: Clay Atlas compiled with Meridian's variables, the same as the theme's `clay.scss`
- `main.css`: Meridian's own component, commerce and portlet styles
- `tokens.css`: the default value of every token in `frontend-token-definition.json` (in Liferay these come from the Style Book)
- `spritemap.svg`: Clay icons with Meridian's icon overrides

## Adding a component

Create `src/stories/components/YourThing.stories.js`:

```js
export default {
	title: 'Components/Your thing',
	parameters: {docs: {description: {component: 'What it is and when to use it.'}}},
};

export const Default = {
	render: () => `<div class="your-clay-markup">…</div>`,
};
```

It gets a docs page automatically.

## Project layout

```
.storybook/          Storybook config (title, CSS links)
.github/workflows/   GitHub Pages deploy
meridian/            Copy of the Meridian theme source (don't edit; sync instead)
scripts/             build-meridian.mjs, sync-meridian.mjs
src/stories/         Foundations, components, patterns
```

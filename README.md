# treeignore-website

Quartz-powered documentation site for the [.treeignore](https://github.com/ciroalo/treeignore) configuration format.

Live at: https://ciroalo.github.io/treeignore-website

## How It Works

This repo is a Quartz 4 site. It does **not** contain the documentation markdown files directly. Instead, the GitHub Actions workflow:

1. Clones the [treeignore](https://github.com/ciroalo/treeignore) repo at build time
2. Copies `docs/` and `examples/` into Quartz's `content/` directory
3. Transforms internal links to work with Quartz's routing
4. Builds the static site and deploys to GitHub Pages

This means documentation lives in one place (`treeignore` repo) and is never duplicated.

## Rebuild Triggers

The site rebuilds when:

- This repo (`treeignore-website`) is pushed to `v4`
- The `treeignore` repo dispatches a `docs-updated` event (triggered automatically when docs change on `main`)
- A manual workflow dispatch is triggered

## Setup (One-Time)

### 1. Fork Quartz

```bash
git clone https://github.com/jackyzha0/quartz.git treeignore-website
cd treeignore-website
```

### 2. Replace configuration

Copy these files from this repo into your Quartz clone:

- `quartz.config.ts` → replaces the default config
- `.github/workflows/deploy.yml` → replaces the default deploy workflow
- `_content_overrides/index.md` → landing page (lives in this repo, not in treeignore)

### 3. Set the remote

```bash
git remote set-url origin https://github.com/ciroalo/treeignore-website.git
git remote add upstream https://github.com/jackyzha0/quartz.git
```

### 4. Push

```bash
git push -u origin v4
```

### 5. Enable GitHub Pages

Go to **Settings → Pages → Source** and select **GitHub Actions**.

### 6. Set up the dispatch token

For the `treeignore` repo to trigger rebuilds on this repo:

1. Create a **Personal Access Token** (classic) with `repo` scope at https://github.com/settings/tokens
2. In the **treeignore** repo, go to **Settings → Secrets and variables → Actions**
3. Add a new secret named `WEBSITE_DISPATCH_TOKEN` with the token value
4. Copy `trigger-rebuild.yml` into `treeignore/.github/workflows/trigger-rebuild.yml`

### 7. Update baseUrl

Edit `quartz.config.ts` and update `baseUrl` to match your actual deployment URL:

```typescript
baseUrl: "ciroalo.github.io/treeignore-website",
```

If you set up a custom domain later, change this accordingly.

## Local Development

```bash
npm i
npx quartz build --serve
```

This builds using whatever is in `content/`. For a full test with the treeignore docs:

```bash
# Clone treeignore docs into content manually
git clone https://github.com/ciroalo/treeignore.git _treeignore_source
cp _treeignore_source/docs/*.md content/
cp _content_overrides/index.md content/index.md
npx quartz build --serve
```

## Updating Quartz

To pull in upstream Quartz updates:

```bash
git fetch upstream
git merge upstream/v4
```

Resolve any conflicts in `quartz.config.ts` if needed.

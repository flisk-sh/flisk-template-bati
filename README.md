# React + API starter

[![Deploy to Flisk Ship](https://ship.flisk.si/button.svg)](https://ship.flisk.si/deploy?url=https://github.com/flisk-sh/flisk-template-bati)

A React app and its API in one project, on one address. React 19 with Vite and [Vike](https://vike.dev) for the pages, [Hono](https://hono.dev) for the API, TypeScript in both.

## Start your own

Press **Use this template** on GitHub, or copy the files without the history:

```bash
npx degit flisk-sh/flisk-template-bati my-app
cd my-app
npm install
npm run dev
```

Open http://localhost:3000. You need Node.js 22.12 or newer.

## Where things are

| File | What it is |
| --- | --- |
| `pages/index/+Page.tsx` | the page (a folder in `pages/` is a page) |
| `pages/index/+data.ts` | what the page reads on the server |
| `server/app.ts` | the API |
| `server/todos.ts` | the data, kept in memory: put your database here |
| `test/app.test.mjs` | starts the built app and uses it over HTTP |

## Check it

```bash
npm run typecheck && npm run build && npm test
```

## Deploy it

Press **Deploy to Flisk Ship** above: one press, and Ship signs you in with GitHub and puts this template online. For your own copy, change the repository in the button's link, or paste its name at [ship.flisk.si](https://ship.flisk.si). Ship runs `npm ci`, `npm run build` and `npm start`, and gives you a public address.

Any host that runs a Node app works the same way: `npm run build`, then `npm start` with `PORT` set. There is a [`Dockerfile`](Dockerfile) too.

## Use it in a Flisk project

[Flisk](https://github.com/flisk-sh/flisk-cli) runs several services together on your computer. This repo already includes a [`service.json`](service.json) that registers the resource as `bati-app`, so Flisk picks it up when this folder is inside a Flisk project.

```bash
# from the folder that contains this template
flisk up
```

To add a second copy to the same project, give it another resource name, unique across Flisk projects that share one Docker daemon:

```bash
flisk resource bati-app-copy --type bring-your-own --stack shop --dockerfile ./Dockerfile --yes
```

After `flisk up`, open the URL printed by `flisk status` (for a web UI like this one it is the host-root URL, not `/api/bati-app`). The container contract is in [docs/byo.md](https://github.com/flisk-sh/flisk-cli/blob/main/docs/byo.md).

## Where it comes from

Started from create-bati 0.0.343 (React + Hono) and kept here as ordinary code, so you can read, change and deploy it. It is not an official release of that project.

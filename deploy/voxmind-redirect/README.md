# voxmind.space redirect

voxmind.space was the product's first domain. Its Vercel project, `voxmind`, is
connected to this repository and builds on every push. The `vercel.json` at the
repository root tells that build to skip the app and serve only this: a permanent
redirect of every path to the same path on mockaloud.com, and 410 for the old
`/blog/` pages, which were deleted. `public/gone.html` is the body of the 410.

The app itself runs on Cloudflare (`npx wrangler deploy`) and does not read
`vercel.json`. Do not remove that file while the Vercel project is connected, or
the next push puts a broken copy of the app on voxmind.space.

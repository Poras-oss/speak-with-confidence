# voxmind.space redirect

voxmind.space was the product's first domain. This folder is everything the Vercel
project `voxmind` serves now: a permanent redirect of every path to the same path
on mockaloud.com, and 410 for the old `/blog/` pages, which were deleted.

Deploy from this folder with `vercel deploy --prod` (the folder is linked to the
`voxmind` project). Do not deploy the app itself to that project again, or Google
sees the site under two names.

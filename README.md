# museum-lookup-nextjs

**Version 0.1.0** | Early. It does what is described here and little else.

A research page for exploring related portraits and their origins.

### In this version

- Next.js page with the face search widget
- Referral code kept in one place
- Notes on responsible use

### Planned

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

### Run

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

### Snippet

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

See also https://faceecho.com (hosted face search).

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

MIT. History in CHANGELOG.md.

# GLC Listing Autofill — Chrome Extension

One-click NAP form fill for **any** directory site (Apple, Canada411, chambers, etc.). You still log in and click Submit — the extension handles paste.

## Install (one time)

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this folder: `tools/listing-autofill-extension/`

## Use on each listing

### 1. Export listing data from the repo

```bash
npm run seo:next-listing -- --write
```

This writes:
- `seo/next-listing.json`
- `tools/listing-autofill-extension/listing-data.json`

For a specific platform:

```bash
npm run seo:next-listing -- --id=canada411 --write
```

### 2. Load into the extension

- Click the **GLC Listing Autofill** extension icon
- Click **Choose file** → pick `listing-data.json`, or paste JSON into the textarea
- Click **Save listing data**

### 3. Fill the form

- Log in to the directory site manually
- Navigate to the add/edit business form
- Click extension → **Fill current page**
- Review fields, fix any misses, click **Submit**

## Playwright batch (Tier 3 easy listings)

For 18 free directories marked `playwright` in the registry:

```bash
# One-time login per platform
npm run seo:auth-save -- --id=brownbook

# Auto-fill (headed = you review + submit)
npm run seo:auto-submit -- --id=brownbook --headed

# Batch all pending easy listings (with saved sessions)
npm run seo:auto-submit -- --batch=easy --headed
```

Sessions save to `seo/browser-sessions/` (gitignored).

## Which tool when?

| Platform type | Tool |
|---------------|------|
| Apple, Canada411, GBP, chambers | **Extension** |
| Brownbook, Cylex, Hotfrog, 411.ca, etc. | **Playwright batch** |
| After any submit | `npm run seo:verify-listings` |

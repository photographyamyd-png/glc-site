# Local preview ports (GLC)

**Do not use port 3015.** Reserved for Stuart Thomas Construction private client preview (`/preview-3015`).

Historical snow hub worktree that previously used 3015 now maps to **3025** (see `app/sandbox/snow-history/page.tsx`).

| Port | Use |
|------|-----|
| 3011–3014, 3016–3017 | GLC historical snow hub worktrees |
| 3025 | GLC history commit `07d4477` (was 3015) |
| 3015 | **STC only** — never start `next` for glc-site / glc-snow-* here |

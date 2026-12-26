# PULSE Korea — v1.0

Business education and intelligence for students pursuing business and MBA studies in Korea.

**Production:** https://pulse-korea.vercel.app/

The approved v1.0 release is committed in `dist/`. This is the exact public static release from the completed Batch 11 qualification; no private review archives, credentials or individual student state are included.

- All 11 intelligence modules and 1,557 public catalogue identities.
- Student Navigator and Hodu companion.
- Evidence is dated and scoped, not a guarantee of admission, eligibility, funding or employment.
- Student progress is device- and origin-local; saved state on another domain does not automatically transfer.

## Run locally

```sh
node release-v1/import.mjs
python -m http.server 8000 --directory dist
```

Vercel deploys `dist/` from the `main` branch, verifying the pinned SHA-256 manifest before publishing. The initial one-time import is preserved in repository history; the current verification script uses only committed files. No automatic evidence refresh is configured.

## Repository history

The original prototype files at the repository root and the earlier tests remain for historical reference. The v1.0 production application is under `dist/`, and `release-v1/manifest.json` records its release file hashes.

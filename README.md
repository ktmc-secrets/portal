# KTMC Secrets — setup (all free tiers)

## Firebase (Spark plan)
1. Create project → Realtime Database (asia-southeast1) → paste `database.rules.json`.
2. Authentication → enable: Google, Facebook, Apple, GitHub, Microsoft, Twitter, Yahoo,
   Email/Password, Phone, Anonymous, and an OIDC provider (原生供應商) if wanted.
   Each social provider needs its own developer-app keys (console wizard guides you).
   Add `YOUR_USER.github.io` to Authorized domains. Phone auth on Spark = 10 SMS/day.
3. Cloud Messaging → generate Web Push certificate → VAPID key → `firebase-config.js`.
4. Project settings → Service accounts → generate private key JSON.
5. Sign in once on the site, copy your uid, then in the DB console set `admins/<uid> = true`.

## GitHub
6. This repo public → Settings → Pages → deploy from `main` (site URL = SITE_URL).
7. Create a second PUBLIC repo `ktmc-secrets-images` (images are public content anyway;
   public repos also give unlimited Actions minutes).
8. Fine-grained PAT: Contents read/write on the images repo only → secret `GH_IMAGE_PAT`.
9. Repo secrets: FIREBASE_DB_URL, FIREBASE_SA_JSON (whole JSON), GH_IMAGE_REPO
   (`user/ktmc-secrets-images`), IG_TOKEN, IG_USER_ID, SITE_URL. Enable the workflow.

## Instagram
10. IG account → Professional. Meta app → Instagram product.
    Recommended: "Instagram API with Facebook Login" (FB Page linked to IG) because
    DELETE /{ig-media-id} (takedowns) only works there. Permissions: instagram_basic,
    instagram_content_publish, pages_read_engagement, instagram_manage_contents.
    Get a long-lived token; paste it in Admin → Settings (stored under /secrets).
    The worker auto-refreshes IG-login tokens; FB page tokens are effectively non-expiring.

## Verified platform limits this build respects
- IG API carousel: 2–10 items → 9 user images + 1 title card; ≤8 MB/image; 100 posts/24 h.
- IG API cannot edit captions → post-publish edits: manual (default) or delete+repost.
- RTDB Spark: 1 GB / 10 GB download / 100 connections → worker pauses at 850 MB with a
  public reason banner; images live on GitHub, feed reads are paginated.

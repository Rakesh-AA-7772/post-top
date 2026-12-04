# WE WRITE

A little corner of the internet for short thoughts, conversations, and music.

**Live site:** https://post-top.vercel.app/

WE WRITE is a lightweight, mobile-friendly public wall. People can share short posts, react to ideas, reply to conversations, browse community-shared music, and discover small easter eggs.

## Product areas

- **Feed** — a live stream of recent posts, reactions, post sharing, replies, and a small Top Thinkers panel.
- **Composer** — short text posts with optional image uploads and a character counter.
- **Post details** — reactions and conversation around an individual post.
- **Music** — a community music library with upload and playback controls.
- **Notifications** — updates for activity on your posts.
- **Moderation** — a private admin area for reviewing community reports.

## Built with

- HTML, CSS, and vanilla JavaScript modules
- Firebase Authentication and Cloud Firestore
- Vercel for hosting

## Project structure

The project intentionally keeps its main pages and scripts at the repository root for easy maintenance.

| File | Purpose |
| --- | --- |
| `index.html` | Main feed |
| `feed.js` | Feed rendering, Firestore listeners, reactions, and pagination |
| `post.html` | Create a post |
| `post-detail.html` | Post details and replies |
| `reply.html` | Reply flow |
| `music.html` | Music library |
| `notifications.html` | Activity notifications |
| `about.html` | Product information |
| `admin.html` | Moderation interface |
| `firebase.js` | Firebase client setup |
| `firestore.rules` | Firestore security rules source |
| `theme.css` | Shared visual system |
| `service-worker.js` | PWA caching and offline fallback |

## Local development

Because this is a static site with browser modules, serve the repository through a local web server rather than opening `index.html` directly.

For example, use the Live Server extension in VS Code or another static development server from the repository root. Keep the Firebase project configuration pointed at your own Firebase project when developing locally.

## Deployment

The site is designed for Vercel static hosting. Connect the repository to Vercel and deploy the `main` branch. Firebase Authentication and Firestore must be configured separately, and deployed Firestore rules should be reviewed before making the site public.

## Security note

Firebase web configuration is client-side by design; it is not an authorization boundary. Access control must be enforced by Firestore Security Rules. Review `firestore.rules` against the features enabled in Firebase before deploying rule changes. Never put private service-account credentials in this repository.

---

Made with care by Rakesh.

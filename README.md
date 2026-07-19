# Bharat Samvad — Frontend Prototype

A frontend-only prototype for a government community discussion platform, built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

This is a **prototype for client presentation** — there is no backend, no auth, no database, and no API calls. All content lives in `/data` as hardcoded TypeScript files, and every image is loaded from a public image host (Picsum, Pravatar, UI Avatars).

## Getting Started

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To produce a production build:

```bash
npm run build
npm run start
```

> Note: `next/font/google` fetches the "Plus Jakarta Sans" font at build time, so an internet connection is required for `npm run build` / `npm run dev` to complete successfully the first time.

## What's included

- **Design system** — CSS-variable based theming (`app/globals.css`) with full light/dark mode support, a semantic color palette (primary, secondary, success, warning, danger, info), a type scale, spacing, radii, and shadow tokens, all wired into `tailwind.config.ts`.
- **Reusable component library** (`components/ui`) — Button, IconButton, Badge, Avatar, Card, Chip/Tag, StatusPill, NotificationBadge, Input/Textarea/SearchBox/Select/Checkbox/Radio/Toggle, Tabs, Skeleton, Tooltip, EmptyState, Loader, Modal, Drawer, Dropdown, Breadcrumb, Pagination, Toast.
- **Layout system** (`components/layout`) — collapsible-on-mobile left Sidebar, top Navbar with search/notifications/theme toggle/profile menu, right Sidebar of widgets, and a mobile bottom nav with a floating create button.
- **Feed system** (`components/feed`) — Start Discussion composer, filter tabs (For You / Trending / Latest / Following), and the main PostCard (author + role + category badge, image gallery with thumbnails, status pills, live like/comment/share/save counts, comment preview, inline comment box).
- **Pages** — Home feed, All Discussions, Official Updates, Communities (list + dynamic detail page), Events (list + dynamic detail page), Notifications, Bookmarks, My Activity, Profile, Settings, About, Help, and a custom 404.

## Project structure

```
app/                 Routes (App Router)
components/
  ui/                 Design-system primitives
  layout/             Sidebar, Navbar, RightSidebar, MobileNav, AppShell
  feed/                StartDiscussion, FeedTabs, PostCard
  widgets/             Right-sidebar widgets (trending, events, contributors, poll, etc.)
data/                 Hardcoded posts, users, communities, events, notifications
lib/                  cn() class-merge helper, formatting helpers
types/                Shared TypeScript interfaces
```

## Swapping in real branding

- Wordmark and tagline: `components/layout/Sidebar.tsx`
- Colors: CSS variables at the top of `app/globals.css`
- Font: `app/layout.tsx` (currently Plus Jakarta Sans via `next/font/google`)
- Content: everything under `/data`

## Next steps toward production

This prototype has no backend by design. To ship it for real, the next layer would be: authentication, a database (posts/users/communities/events/notifications), file/image upload, real-time notifications, and moderation tooling — the component library and page structure here are already shaped to drop that in without a redesign.

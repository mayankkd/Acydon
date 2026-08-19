# DECISIONS.md — Engineering & Design Rationale

### Track: Part 2 — The Premium Home Page (Pulse Workspace)
**Candidate**: Mayank Dubey  
**GitHub Repository**: [https://github.com/mayankkd/Acydon](https://github.com/mayankkd/Acydon)  

---

### 1. Why this UI / Product strategy over the obvious alternative rejected?

**Rejected Approach**: The stereotypical AI-generated SaaS landing page with saturated purple/blue mesh gradients, excessive glassmorphism, floating 3D spheres, distracting scroll parallax, and fabricated social proof (fake user counters, fake company logos, fabricated 5-star testimonials).

**Chosen Approach**: A restrained, editorial, and developer-centric landing page inspired by the engineering taste of Linear, Raycast, and Vercel. 
- **Honest Product UI**: Built a real, interactive HTML/CSS/React dashboard preview with live switchable views (`Overview`, `Activity`, and `Deployments`), real commit velocity charts, and realistic data labeled explicitly as *"Sample Workspace Data"*.
- **Visual Discipline & Restraint**: Employed a flat 1px neutral border system (`#e4e4e7` / `#27272a`), tight typography hierarchy (`Inter` + `JetBrains Mono`), generous whitespace, and sharp 2px–3px radiuses rather than bubbly cards.
- **True Theme Engineering**: Implemented comprehensive dark and light modes with seamless contrast rather than a half-baked dark overlay.

---

### 2. One trade-off made under the time limit, and what I’d do with a real week

**Trade-off Made**: The activity feed, deployments, and commit velocity charts use structured static demo state in `demoData.js` with client-side interactive tab filtering, rather than dynamic live webhooks or real GitHub API / OAuth token integration.

**With a Real Week**:
1. **Live GitHub/GitLab OAuth Integration**: Allow users to connect a real repository via GitHub Apps or Personal Access Tokens to render their real-time pull requests, commit graph, and GitHub Actions status.
2. **Keyboard-Driven Command Menu (⌘K)**: Implement a fully functional Raycast-style command palette to fuzzy-search across commits, switch active repos, and trigger mock deployments.
3. **Live WebSocket Stream**: Provide a live mock streaming mode simulating continuous CI/CD pipeline progress and deployment logs.

---

### 3. Where AI tools were used, and what was personally verified or changed afterward

**AI Usage**: AI was leveraged for rapid structural scaffolding (generating initial component hierarchy, semantic HTML layout skeletons, and drafting mock data structures).

**Personal Verification & Manual Interventions**:
1. **Aesthetic De-noising & De-AI-ification**: AI initially generated decorative backdrop blurs and floating shadow elevations. I manually stripped these out, simplified corner radiuses to flat 2px/3px boundaries, eliminated bouncy keyframe animations in favor of instant transitions, and tuned the typography scale and tracking (`letter-spacing: -0.04em`).
2. **Responsive Layout Auditing**: Manually tested across 1440px desktop, 768px tablet, and 390px mobile viewport widths, fixing horizontal overflow on table columns, re-architecting the mobile navigation into an opaque slide-down drawer, and adjusting chart padding for small screens.
3. **Semantic & Accessibility Verification**: Ensured semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), valid ARIA roles for tab switching (`role="tab"`, `aria-selected`), and accessible focus visible outlines throughout.

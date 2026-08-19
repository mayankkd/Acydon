# DECISIONS.md — Engineering & Design Rationale

**Track**: Part 2 — The Premium Home Page (Product: Pulse Workspace)  
**Candidate**: Mayank Dubey  
**Repository**: [https://github.com/mayankkd/Acydon](https://github.com/mayankkd/Acydon)  

---

### 1. Why this ingestion strategy over the obvious alternative you rejected?

- **Workspace Data Ingestion Strategy**: Pulse aggregates GitHub commits, deployments, issues, and project health into a single unified event pipeline. 
  - *The Obvious Alternative Rejected*: Heavy real-time polling across dozens of individual REST endpoints per repo, which quickly hits GitHub rate limits, causes client-side thrashing, and creates fragmented, disjointed tabs.
  - *The Strategy Chosen*: A unified normalized stream model where events across repositories (`pulse-core`, `api-gateway`, `web-client`) are ingested into a singular normalized timeline. On the landing page, this is demonstrated through realistic, structured client-side demo state with instant tab views (`Overview`, `Activity`, `Deployments`).
- **UI & Presentation Strategy**:
  - *The Obvious Alternative Rejected*: The generic AI-generated template aesthetic (glowing purple/blue blobs, excessive glassmorphism, floating 3D objects, generic "AI-powered revolution" claims, and fake social proof/testimonials).
  - *The Strategy Chosen*: An editorial, quiet, and disciplined developer tool interface (inspired by Linear and Vercel) featuring flat 1px hairline borders (`#e4e4e7` / `#27272a`), tight tracking (`-0.04em`), generous whitespace, and clearly labeled *"Sample Workspace Data"*.

---

### 2. One trade-off you made under the time limit, and what you’d do with a real week.

- **Trade-off Under the Time Limit**: Used structured mock workspace data in `demoData.js` with client-side state filtering instead of live GitHub OAuth / Webhook backend integration.
- **With a Real Week**:
  1. **Live GitHub/GitLab App OAuth Integration**: Allow users to authenticate with GitHub and instantly load their active repositories, pull requests, and CI/CD workflow runs.
  2. **Keyboard Command Palette (`⌘K`)**: Implement a native Raycast-style search palette for rapid commit/deployment inspection and shortcut navigation.
  3. **Live WebSocket Stream**: Provide a real-time event pipeline simulating live build logs, test status, and automated deployment promotions.

---

### 3. Where did you use AI tools, and what did you personally verify or change afterward?

- **Where AI was used**: AI was used for rapid initial scaffolding (component hierarchy breakdown, layout skeleton generation, and drafting realistic mock commit/deploy records).
- **What was personally verified and changed**:
  1. **De-AI-ification & Aesthetic Quieting**: AI initially introduced decorative box-shadows, backdrop blurs, and hover lift jumps. I stripped all of these out to establish a 30% quieter design with flat 1px borders, sharp 2px–3px radiuses, and zero gradients.
  2. **Responsive Layout Auditing**: Tested viewports at 1440px desktop, 768px tablet, and 390px mobile, resolving table overflow, implementing a clean mobile navigation drawer, and tuning whitespace.
  3. **Semantic HTML & Accessibility**: Verified semantic layout tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), valid tablist ARIA attributes (`role="tab"`, `aria-selected`), and accessible focus states across both Light and Dark themes.

# Enventor Beauty Fridge Web

React + TypeScript + Tailwind implementation of the “Beauty, Kept Fresh” independent-site concept described in `files/网站设计方案建议.pdf`. This repo contains the UI scaffolding for the home, product, ritual science, gallery, bundle, and story experiences so the brand team can iterate beyond the single-file demo prototype.

## Stack

- [Vite](https://vitejs.dev/) + React 19 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) (custom config w/ Playfair Display, DM Sans, Caveat fonts)
- [React Router](https://reactrouter.com/) for multi-page IA
- [lucide-react](https://lucide.dev/) icon set

## Project structure

```
web/
├── public/                  # static assets
├── src/
│   ├── components/
│   │   └── layout/          # Announcement bar, navbar, footer, layout shell
│   ├── hooks/               # useScrollReveal intersection observer hook
│   ├── pages/               # Routed screens (Home, Story, Product, Science, etc.)
│   ├── App.tsx              # Router definition
│   ├── main.tsx             # React entry + BrowserRouter
│   └── index.css            # Fonts, Tailwind directives, shared utilities
├── tailwind.config.js       # Theme tokens, animations, and file scanning paths
├── package.json             # Scripts + dependencies
└── README.md                # (this file)
```

Each page mirrors a section from the requirements doc:  
- `HomePage` stitches the hero, ritual comparison, DIY showcase, bundle upsell, social proof, capacity visualizer, benefits table, and FAQ.  
- `SciencePage`, `CollectionsPage`, `GalleryPage`, and `BundlesPage` are ready for CMS/in-house content that matches the “education, inspiration, exclusive offers” IA.  
- `ProductPage` reuses the PDP logic (image gallery, bundle toggle, sticky mobile CTA).  
- `StoryPage` provides the narrative layout for brand storytelling.  
- `SupportPage` backs the footer links and gives ops a drop-in surface for forms later.

## Getting started

```bash
cd web
npm install
npm run dev
```

Visit http://localhost:5173 to explore the routed experience.

## Building for production

```bash
cd web
npm run build   # emits static assets in dist/
npm run preview # optional: serve the production build locally
```

## Next steps

1. Replace the placeholder images (currently from Googleusercontent) with approved brand assets or a headless CMS feed.
2. Wire content modules (Science, Gallery, Bundles) to the marketing calendar or CMS so growth + ops teams can update copy without touching code.
3. Add analytics and express checkout integrations (Apple Pay, Google Pay, etc.) per the UX spec’s conversion plan.
4. Consider Storybook or unit tests for critical components if the team anticipates heavy design iteration.*** End Patch

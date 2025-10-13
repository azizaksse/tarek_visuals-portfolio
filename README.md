# tarek_visuals - Photography Portfolio

A stunning dark mode photography portfolio built with Next.js 14, featuring clean white accents and modern UI/UX.

## ✨ Features

- 🎨 **Dark Mode Design** - Elegant dark theme with clean white accents
- 🖼️ **Full-Screen Image Slider** - Hero section with smooth transitions and auto-play
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 🎭 **Masonry Gallery** - Beautiful image grid with react-masonry-css
- 🔍 **Lightbox Integration** - Full-featured image viewer with LightGallery
- 🎯 **Vertical Navigation** - Fixed left sidebar on desktop, hamburger menu on mobile
- 🗂️ **Gallery Filtering** - Dynamic category-based image filtering
- 📝 **Contact Form** - Validated form with Zod and react-hook-form
- ⚡ **Smooth Animations** - Framer Motion for buttery smooth transitions
- 🚀 **ISR Support** - Ready for Incremental Static Regeneration

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Form Validation:** React Hook Form + Zod
- **Image Gallery:** LightGallery + react-masonry-css
- **Icons:** Lucide React

## 📦 Installation

Before you start, make sure you have the following installed:

- **Node.js 18.17+** (LTS recommended)
- **npm 9+** (ships with the latest Node installers)

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

If you prefer `pnpm` or `yarn`, install dependencies with your preferred package manager and update the commands accordingly.

## 🧑‍💻 Local development workflow

1. **Copy environment variables (optional):**
   - This project does not require any secrets by default, but if you add services (analytics, form handlers, etc.) create a `.env.local` file based on `.env.example` (if available) and restart the dev server after editing it.
2. **Launch the dev server:** `npm run dev`
3. **Lint while you work (optional but recommended):** `npm run lint`
4. **Stop the dev server:** Press `Ctrl + C` in the terminal when you're finished.

Hot reloading is enabled by default—any file you edit under `app/` or `components/` will trigger an automatic refresh in the browser.

## 🎯 Project Structure

```
tareQ visual/
├── app/
│   ├── gallery/
│   │   └── page.tsx          # Gallery page with filters
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page with hero slider
├── components/
│   ├── ContactForm.tsx        # Contact form with validation
│   ├── MasonryGallery.tsx     # Masonry grid gallery
│   └── Navbar.tsx             # Vertical navigation
├── public/
│   └── images/                # Place your images here
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  dark: {
    DEFAULT: '#0a0a0a',
    lighter: '#1a1a1a',
    border: '#2a2a2a',
  },
}
```

### Images

Replace the Unsplash URLs in the components with your own images:

1. Add images to `/public/images/`
2. Update image paths in:
   - `app/page.tsx` (hero slider)
   - `components/MasonryGallery.tsx` (featured gallery)
   - `app/gallery/page.tsx` (main gallery)

### Contact Form

To integrate email functionality:

1. Set up an API route at `app/api/contact/route.ts`
2. Use services like SendGrid, Resend, or Nodemailer
3. Update the form submission in `components/ContactForm.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

```bash
npm run build
npm run start
```

### Pushing your changes to GitHub

The sandbox used for this project cannot reach GitHub directly. When you are ready to publish your work, pull the repository to your local machine and follow the step-by-step guide in [`docs/PUSHING_TO_GITHUB.md`](docs/PUSHING_TO_GITHUB.md) to configure your remote, authenticate, and push the branch. The guide now also explains how to export a patch from the sandbox so you can transfer the latest commits before pushing from your own machine.

## 📝 To-Do

- [ ] Add blog section
- [ ] Implement admin panel for image management
- [ ] Add more gallery categories
- [ ] Integrate with a headless CMS
- [ ] Add SEO optimization
- [ ] Implement real-time analytics

## 📄 License

MIT License - feel free to use this project for your portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built by tarek_visuals with ❤️ and ☕

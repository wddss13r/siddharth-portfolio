# Siddharth — Digital Architect Portfolio

> Cyber-Dark Glassmorphism. Built with React + Vite + Tailwind + Framer Motion.

---

## Stack
- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS 3 (utility-first)
- **Animations**: Framer Motion 11
- **Fonts**: Space Grotesk (headings) + IBM Plex Mono (body/code)

---

## Local Dev

```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## ReactBits Integration

The code has `// PLACEHOLDER` comments where you drop in ReactBits components.

### 1. TextPressure (Hero title)
```bash
npx shadcn@latest add @react-bits/TextPressure
```
In `App.jsx`, find the `<h1>` block in the `Hero` component and replace it:
```jsx
// Remove the <h1>...</h1> block and replace with:
<TextPressure text="SIDDHARTH" className="font-display text-8xl font-black" />
```

### 2. TiltedScroll / SpotlightCard (Project cards)
```bash
npx shadcn@latest add @react-bits/SpotlightCard
```
In `ProjectCard`, wrap the return's `GlassCard` with `SpotlightCard`:
```jsx
<SpotlightCard spotlightColor="rgba(0, 209, 255, 0.15)">
  {/* existing card content */}
</SpotlightCard>
```

### 3. ShinyText (Section labels)
```bash
npx shadcn@latest add @react-bits/ShinyText
```
Replace the built-in `ShinyText` placeholder at the top of `App.jsx` with the real import.

### 4. LightPillar (Hero background)
```bash
npx shadcn@latest add @react-bits/LightPillar
```
Add inside the `Hero` section's ambient div:
```jsx
<div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
  <LightPillar
    topColor="#5227FF"
    bottomColor="#00D1FF"
    intensity={0.6}
    rotationSpeed={0.2}
    glowAmount={0.003}
    mixBlendMode="screen"
    quality="medium"
  />
</div>
```

---

## Deploy to Vercel (5 min)

### Method A — GitHub → Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "init: siddharth portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/siddharth-portfolio.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) → Log in with GitHub
   - Click **"Add New Project"** → Select your repo
   - Framework: **Vite** (auto-detected)
   - Build command: `npm run build`
   - Output dir: `dist`
   - Click **Deploy**

3. You'll get `siddharth-portfolio.vercel.app` in ~60 seconds.

### Method B — StackBlitz

1. Go to [stackblitz.com](https://stackblitz.com) → **New Project → Vite/React**
2. Replace all files with this project's code
3. Click **Deploy** → connects to Vercel automatically

---

## Customization

| Variable | Location | Value |
|---|---|---|
| Background | `tailwind.config.js` → `cyber-bg` | `#050505` |
| Accent Cyan | `tailwind.config.js` → `cyber-cyan` | `#00D1FF` |
| Accent Green | `tailwind.config.js` → `cyber-green` | `#39FF14` |
| Heading Font | `index.css` → `.font-display` | Space Grotesk |

---

Built by Siddharth · 2026

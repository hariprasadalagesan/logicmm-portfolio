# LogicMM Portfolio

A modern, responsive portfolio website for Prasanna Venkat Ramana I - Automation Engineer specializing in PLC programming and industrial automation.

![Portfolio Preview](./public/preview.png)

## 🚀 Live Demo

**[View Live Site](https://logicmm.github.io/logicmm-portfolio)**

## ✨ Features

- **Modern Design**: Clean, dark-themed UI with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Fast Performance**: Optimized build with Vite for lightning-fast load times
- **SEO Ready**: Meta tags and semantic HTML for better search engine visibility
- **Accessible**: ARIA labels, keyboard navigation, and focus states
- **Smooth Animations**: Framer Motion animations for engaging user experience

## 🛠 Tech Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router (HashRouter for GitHub Pages)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: GitHub Pages

## 📁 Project Structure

```
logicmm-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── layout/             # Layout components (Navbar, Footer)
│   │   ├── sections/           # Page sections (Hero, About, Projects, etc.)
│   │   └── ui/                 # Reusable UI components
│   ├── data/                   # Data files (profile, projects, skills)
│   ├── hooks/                  # Custom React hooks
│   ├── styles/                 # Global styles
│   ├── utils/                  # Utility functions
│   ├── App.tsx                 # Main App component
│   └── main.tsx                # Entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/logicmm/logicmm-portfolio.git
cd logicmm-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🌐 Deployment

### Option 1: GitHub Actions (Recommended)

1. Push your code to the `main` branch
2. Go to **Settings > Pages** in your repository
3. Select "GitHub Actions" as the source
4. The workflow will automatically deploy on every push to `main`

### Option 2: Manual Deployment with gh-pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json` homepage:
```json
"homepage": "https://yourusername.github.io/logicmm-portfolio"
```

3. Deploy:
```bash
npm run deploy
```

## ⚙️ Configuration

### Updating Profile Information

Edit `src/data/profile.ts` to update:
- Personal information
- Work experience
- Education
- Contact details

### Adding Projects

Edit `src/data/projects.ts` to add new projects.

### Updating Skills

Edit `src/data/skills.ts` to update your skills.

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme.

## 📝 Customization

### Changing the Base URL

If deploying to a different path, update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Import and add it to `App.tsx`
3. Add a navigation link in `src/data/profile.ts`

## 🔧 Troubleshooting

### 404 Errors on Refresh

This project uses `HashRouter` to avoid 404 errors on page refresh when hosted on GitHub Pages.

### Assets Not Loading

Make sure the `base` path in `vite.config.ts` matches your repository name.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For any questions or suggestions, please reach out:

- Email: prasanna@logicmm.com
- LinkedIn: [Prasanna Venkat Ramana I](https://www.linkedin.com/in/logicmm/)

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

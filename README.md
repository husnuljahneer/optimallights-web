# Optimal Lights - Next.js Website with Tailwind CSS

A modern website built with Next.js and Tailwind CSS that can be exported as static HTML files. Features a navbar design inspired by the Tailwind CSS website.

## 🚀 Features

- **Next.js 16** with App Router
- **Tailwind CSS v4** for styling
- **TypeScript** for type safety
- **Static Export** capability for pure HTML/CSS/JS output
- **Responsive Design** with mobile-first approach
- **Modern UI Components** with gradient backgrounds and smooth animations
- **Navbar** that replicates the Tailwind CSS website design

## 📁 Project Structure

```
optimalLights/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       └── Navbar.tsx
├── out/                    # Static export output
├── next.config.ts         # Next.js configuration with static export
├── package.json
└── serve-static.sh        # Script to serve static files locally
```

## 🛠️ Development

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/jjaha00/Personal/optimalLights
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Development Server

**Start the development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## 📦 Building for Production

### Static Export (HTML Output)

To build the website as static HTML files:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **The static files will be generated in the `out/` directory:**
   - `out/index.html` - Main homepage
   - `out/_next/` - JavaScript and CSS assets
   - `out/404.html` - 404 error page

### Testing the Static Export

**Serve the static files locally:**
```bash
./serve-static.sh
```

This will start a local server at [http://localhost:8000](http://localhost:8000) to test the static export.

## 🎨 Design Features

### Navbar Design
The navbar replicates the Tailwind CSS website design with:
- Sticky positioning at the top
- Clean white background with subtle border
- Logo with gradient background
- Navigation links with hover effects
- Highlighted "Plus" button with gradient
- GitHub icon link
- Search button with keyboard shortcut indicator
- Responsive mobile menu

### Homepage Components
- Hero section with gradient text
- Code example showcase
- Feature cards with icons
- Footer with branding

### Responsive Design
- Mobile-first approach
- Responsive navigation menu
- Flexible grid layouts
- Optimized typography for all screen sizes

## 🔧 Configuration

### Next.js Configuration (`next.config.ts`)
```typescript
const nextConfig: NextConfig = {
  output: 'export',      // Enable static export
  trailingSlash: true,   // Add trailing slashes to routes
  images: {
    unoptimized: true,   // Disable image optimization for static export
  },
};
```

### Tailwind CSS
The project uses Tailwind CSS v4 with:
- Utility-first approach
- Custom gradient colors
- Responsive variants
- Modern CSS features

## 📱 Browser Support

The static export works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🚀 Deployment

The static files in the `out/` directory can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `out/` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Upload the `out/` folder contents
- **AWS S3**: Upload to an S3 bucket with static website hosting
- **Any web server**: Copy files to your web server's document root

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production and create static export
- `npm run start` - Start production server (for SSR mode)
- `npm run lint` - Run ESLint
- `./serve-static.sh` - Serve static export locally

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and Tailwind CSS

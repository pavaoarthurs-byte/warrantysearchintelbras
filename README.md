# Warranty Search - Intelbras

🟢 A cyberpunk-themed warranty information search application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Designed for Vercel deployment with a modern neon green and black aesthetic inspired by Intelbras branding.

## ✨ Features

- **🔍 Fast Product Search**: Search warranty information by product code or name
- **⚡ Real-time Results**: Instant warranty status, expiry dates, and coverage details
- **🎨 Cyberpunk Design**: Green neon effects on dark background with smooth animations
- **📱 Responsive**: Full mobile and tablet support
- **♿ Accessible**: WCAG compliant with semantic HTML
- **🚀 Optimized**: Production-ready with performance optimization
- **🔐 Type-Safe**: Full TypeScript support throughout

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Deployment**: Vercel
- **Runtime**: Node.js 18+
- **Package Manager**: npm

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- (Optional) Git for version control

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main homepage
│   └── globals.css         # Global styles with Tailwind directives
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer component
│   └── SearchForm.tsx      # Warranty search interface
└── [configuration files]
```

## 🎨 Design System

### Color Palette

- **Primary Neon Green**: `#00ff41`
- **Neon Green Dark**: `#00dd2f`
- **Neon Green Bright**: `#39ff14`
- **Background Black**: `#0a0e27`
- **Light Black**: `#1a1f3a`
- **Lighter Black**: `#2d3451`

### Typography

- **Display Font**: Inter (system font)
- **Monospace Font**: JetBrains Mono
- **Font Weights**: 300, 400, 500, 600, 700

### Effects

- Glowing text shadows
- Animated pulse effects
- Custom scrollbar styling
- Smooth transitions and animations

## 🔍 Demo Products

Test the search functionality with these sample product codes:

| Product Code | Product Name | Status |
|---|---|---|
| FX 1500 | Roteador FX 1500 AC1200 | Active ✓ |
| iMESH 30 | Wi-Fi Router Mesh iMesh 30 | Active ✓ |
| IWD 30 | WiFi 6 Access Point IWD30 | Active ✓ |
| KX 3010 | Câmera IP KX 3010 | Active ✓ |
| IVS 3000 | DVR Intelbras IVS 3000 | Active ✓ |
| EFM 32 | Switch Gerenciável EFM 32 | Active ✓ |
| SG 28G | Smart Switch 28G GSTP2 | Expired ⚠ |
| TIP 100 | Telefone IP TIP 100 | Expired ⚠ |

## 📖 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🚀 Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy the project
vercel
```

### Option 2: Using GitHub

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

### Environment Variables

If needed, add environment variables in the Vercel dashboard:
- Go to Settings → Environment Variables
- Add your `.env.local` variables
- Redeploy

## 📝 Configuration Files

### `next.config.js`
Next.js configuration with:
- React strict mode enabled
- SWC minification

### `tailwind.config.ts`
Custom Tailwind configuration with:
- Custom neon color palette
- Text shadow and box shadow utilities
- Animation keyframes for neon effects
- Font family extensions

### `tsconfig.json`
TypeScript configuration with:
- Path aliases (`@/*`)
- Strict mode enabled
- Modern ES2020 target

### `vercel.json`
Vercel deployment configuration

## 🔧 Customization

### Adding New Components

1. Create a new file in `src/components/`
2. Use TypeScript for type safety
3. Import in your pages

Example:
```typescript
export default function MyComponent() {
  return (
    <div className="card-neon">
      <p className="text-neon-glow">Content</p>
    </div>
  );
}
```

### Modifying Colors

Edit `tailwind.config.ts` to update the neon color palette:

```typescript
colors: {
  neon: {
    green: '#00ff41',
    'green-dark': '#00dd2f',
    // Add your colors here
  },
}
```

### Adding Animations

Add new keyframes in `tailwind.config.ts`:

```typescript
keyframes: {
  'your-animation': {
    '0%': { /* start state */ },
    '100%': { /* end state */ },
  },
}
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Node Modules Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vercel Documentation](https://vercel.com/docs)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: support@intelbras.com

---

**Built with ❤️ for warranty information management**

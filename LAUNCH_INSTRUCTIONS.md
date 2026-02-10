# Launch Instructions - Warranty Search Application


## 🚀 Getting Started

### Step 1: Install Dependencies

First, you need to install Node.js if you haven't already:

**Windows:**
- Download from https://nodejs.org/ (LTS version recommended)
- Run the installer and follow the prompts
- Restart your terminal/PowerShell after installation

**Verify installation:**
```powershell
node --version
npm --version
```

### Step 2: Install Project Dependencies

Once Node.js is installed, open a terminal in the project directory and run:

```bash
npm install
```

This will install all required packages listed in `package.json`.

### Step 3: Start Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## 📝 What's Included

### Project Structure
```
WarrantySearch/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx          # Homepage with warranty search
│   │   └── globals.css       # Global styles & Tailwind directives
│   ├── components/
│   │   ├── Header.tsx        # Branding header
│   │   ├── Footer.tsx        # Footer with links
│   │   └── SearchForm.tsx    # Warranty search interface
│   └── [other configs]
├── package.json              # Dependencies & scripts
├── tailwind.config.ts        # Tailwind & neon theme
├── tsconfig.json             # TypeScript config
├── vercel.json               # Vercel deployment config
└── README.md                 # Full documentation
```

### Built-In Features

✅ **Search Functionality**
- Search by product code or product name
- Real-time warranty status display
- Active/Expired status indicator
- Expiry date calculation

✅ **Cyberpunk Neon Design**
- Green neon (#00ff41) on black background
- Glowing text and card effects
- Smooth animations and transitions
- Responsive layout for all devices

✅ **TypeScript + Next.js 14**
- Full type safety
- App Router for modern routing
- Server-side rendering ready
- Optimized performance

✅ **Tailwind CSS**
- Custom neon color utilities
- Responsive design classes
- Custom animations
- Dark mode optimized

## 🎯 Available Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 🧪 Test the Application

Once the dev server is running, try searching with these demo product codes:

- **FX 1500** - Roteador AC1200 (Active warranty)
- **iMESH 30** - Wi-Fi Router Mesh (Active warranty)
- **IWD 30** - WiFi 6 Access Point (Active warranty)
- **KX 3010** - Câmera IP (Active warranty)
- **SG 28G** - Smart Switch (Expired warranty)
- **TIP 100** - Telefone IP (Expired warranty)

You can also search by partial product name (e.g., "FX", "Router", "Switch")

## 🌐 Deploy to Vercel

### Option 1: Auto-Deploy with GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Vercel automatically detects Next.js and deploys with zero configuration!

### Option 2: Deploy with Vercel CLI

```bash
npm i -g vercel
vercel
```

Follow the prompts to deploy.

## 📚 Documentation

- **README.md** - Complete project documentation
- **tailwind.config.ts** - Custom theme colors and effects
- **.github/copilot-instructions.md** - Development guidelines

## 🛠️ Customization Guide

### Change Colors

Edit `tailwind.config.ts` colors section:
```typescript
colors: {
  neon: {
    green: '#00ff41',      // Change this
    'green-dark': '#00dd2f',
    // ...
  }
}
```

### Add New Pages

Create a new file: `src/app/[page-name]/page.tsx`

```typescript
export default function Page() {
  return (
    <div className="card-neon">
      <h1 className="text-neon-green text-neon-glow">Your Content</h1>
    </div>
  );
}
```

### Add New Components

Create a new file: `src/components/MyComponent.tsx`

```typescript
export default function MyComponent() {
  return (
    <div className="btn-neon">
      Click me
    </div>
  );
}
```

## ⚠️ Troubleshooting

### Port 3000 Already in Use

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace <PID> with the number shown)
taskkill /PID <PID> /F

# Try a different port
$env:PORT=3001; npm run dev
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

### Build Fails

```bash
# Clear Next.js cache
rm -r .next

# Rebuild
npm run build
```

## 📞 Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **TypeScript Docs**: https://www.typescriptlang.org/docs
- **Vercel Docs**: https://vercel.com/docs

## 🎉 You're Ready!

Your warranty search application is fully configured and ready to develop!

**Next Steps:**
1. Install Node.js if needed
2. Run `npm install` in the project directory
3. Run `npm run dev`
4. Open http://localhost:3000 in your browser
5. Start exploring and customizing!

Happy coding! 🚀✨

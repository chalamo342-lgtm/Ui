# VibeChain - Social Video Platform UI/UX

🎬 A modern, futuristic React component library for a social video platform called **VibeChain**.

## 🌟 Features

### Complete UI/UX Design System
- ✨ **Dark Mode**: Pure black background with neon gradients
- 🎨 **Neon Colors**: Pink (#FF1493), Purple (#A855F7), Violet (#7C3AED), Cyan (#00D9FF)
- 💫 **Glassmorphism**: Backdrop blur effects with semi-transparent cards
- 🎭 **Smooth Animations**: Framer Motion transitions on all interactions
- 📱 **Mobile-First**: 360x740px realistic phone frame mockups

### 8 Production-Ready Screens

1. **Onboarding Screen** - Welcome experience with feature highlights
2. **Login Screen** - OAuth buttons (Google, Apple, Email)
3. **Home Feed** - TikTok-style vertical video scroll with actions
4. **Explore Screen** - Search, trending chains, top creators, categories
5. **Chain Detail** - Visual timeline with chain progression
6. **Record/Create** - Camera UI with effects and recording timer
7. **Profile Screen** - User stats, video grid, follower info
8. **Notifications Screen** - Activity feed with likes, comments, follows

### Reusable Components

- **Button** - 4 variants (primary, secondary, outline, ghost)
- **Card** - Glassmorphic with customizable glow effects
- **Avatar** - With borders, online indicators, verified badges
- **Badge** - 4 color variants with icons
- **IconButton** - Circular buttons with optional counts
- **Input** - Glassmorphic forms with icons
- **VideoCard** - Video display with stats
- **NavTab** - Navigation tabs with active states
- **NotificationItem** - Pre-built notification cards
- **Skeleton** - Loading state animations

## 🚀 Quick Start

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Design Specifications

### Color Palette

```typescript
const colors = {
  primary: {
    pink: '#FF1493',
    purple: '#A855F7',
    violet: '#7C3AED',
    cyan: '#00D9FF',
  },
  neutral: {
    black: '#000000',
    dark: '#0A0A0A',
    white: '#FFFFFF',
  },
};
```

### Typography

- **Font Family**: Poppins (modern, clean, professional)
- **Font Weights**: 300-900
- **Sizes**: xs (12px) to 5xl (48px)

### Spacing System

8px-based grid system:
- xs: 4px
- sm: 6px
- md: 8px
- lg: 12px
- xl: 16px
- 2xl: 20px
- 3xl: 24px
- 4xl: 32px
- 5xl: 40px
- 6xl: 48px

### Animations

- **Fast**: 150ms
- **Base**: 300ms
- **Slow**: 500ms
- **Slower**: 800ms

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with font imports
│   ├── page.tsx            # Main showcase page
│   └── globals.css         # Global styles
├── components/
│   ├── shared/
│   │   └── UIComponents.tsx # Reusable UI components
│   ├── screens/
│   │   ├── OnboardingScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── HomeFeedScreen.tsx
│   │   ├── ExploreScreen.tsx
│   │   ├── ChainDetailScreen.tsx
│   │   ├── RecordScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── NotificationsScreen.tsx
│   └── VibeChainShowcase.tsx # Main showcase component
├── lib/
│   └── design-system.ts    # Design system specifications
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🛠️ Technology Stack

- **React 18** - UI library
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## 💡 Usage Examples

### Using Individual Screens

```tsx
import { HomeFeedScreen } from '@/components/screens/HomeFeedScreen';

export default function App() {
  return <HomeFeedScreen />;
}
```

### Using Reusable Components

```tsx
import { Button, Card, Avatar } from '@/components/shared/UIComponents';

export default function MyComponent() {
  return (
    <Card glow="pink">
      <Avatar size="lg" border />
      <Button variant="primary">Join Chain</Button>
    </Card>
  );
}
```

### Accessing Design System

```tsx
import { designSystem } from '@/lib/design-system';

const primaryColor = designSystem.colors.primary.pink;
const spacing = designSystem.spacing.lg;
```

## 🎬 Interactive Showcase

The main showcase page (`/`) features:
- All 8 screens in an interactive carousel
- Previous/Next navigation
- Grid-based quick navigation
- Realistic phone frame mockups
- Screen information display
- Responsive design for all devices

## 🌈 Customization

### Change Primary Colors

Edit `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      'vibe-pink': '#YOUR_COLOR',
      'vibe-purple': '#YOUR_COLOR',
      // ...
    },
  },
}
```

### Add New Screens

1. Create new component in `components/screens/`
2. Add to `screens` array in `VibeChainShowcase.tsx`
3. Component will auto-integrate into navigation

## 📱 Responsive Design

- Mobile-first approach
- Phone frame: 360x740px
- Optimized for all screen sizes
- Touch-friendly interactions
- Smooth transitions on all devices

## 🔗 API Integration Ready

All components are prepared for API integration:
- State management hooks ready
- Event handlers configured
- Data-driven rendering
- Loading states with skeletons

## 🎓 Learning Resources

- View `lib/design-system.ts` for complete design specifications
- Check `components/shared/UIComponents.tsx` for component patterns
- Review individual screens for implementation examples

## 📝 License

MIT License - Feel free to use this for your projects!

## 🙌 Contributing

Contributions are welcome! Feel free to:
- Add more screens
- Improve animations
- Enhance accessibility
- Fix bugs
- Add new components

## 🚀 Deployment

Deploy with Vercel (recommended for Next.js):

```bash
npm install -g vercel
vercel
```

Or use any static hosting:

```bash
npm run build
npm run start
```

---

**VibeChain** - Build the chain. Keep the vibe going. 🎬✨

# InOrbyt Business Cards - Next.js

A modern Next.js application showcasing interactive business cards for InOrbyt. Features double-sided circular cards with smooth animations and responsive design.

## Features

- **Interactive Business Cards**: Click to flip between front and back sides
- **Smooth Animations**: Powered by Framer Motion for fluid transitions
- **Responsive Design**: Optimized for all screen sizes
- **Modern Stack**: Next.js 15, TypeScript, Tailwind CSS
- **SEO Optimized**: Meta tags, Open Graph, and Twitter cards
- **Performance**: Optimized fonts and images

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Fonts**: DM Serif Display, Inter (via Next.js font optimization)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── components/          # React components
│   │   ├── BusinessCard.tsx
│   │   ├── BusinessCardShowcase.tsx
│   │   └── ui/             # UI component library
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── public/                  # Static assets
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Design System

### Colors
- **Deep Teal**: #083D3C (Primary brand color)
- **Burnt Orange**: #E47E44 (Accent color)
- **Warm Cream**: #F9F3EA (Background color)

### Typography
- **Headings**: DM Serif Display
- **Body Text**: Inter Regular

### Card Specifications
- **Shape**: Circular (3.5" diameter)
- **Style**: Double-sided with flip animation
- **Content**: Brand logo, messaging, QR codes

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Deployment

The application is optimized for deployment on platforms like:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## License

Private project for InOrbyt.
# Personal Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS, inspired by Brittany Chiang's portfolio design.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive
- ⚡ Built with React and Vite
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS for styling
- 🚀 Optimized for performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Customization

### Update Personal Information

1. **Header Component** (`components/Header.tsx`):
   - Update "Your Name" with your actual name
   - Update social media links (GitHub, LinkedIn, CodePen)

2. **Hero Component** (`components/Hero.tsx`):
   - Update name and tagline
   - Customize the description

3. **About Component** (`components/About.tsx`):
   - Update your bio and location
   - Modify the technologies list
   - Replace the placeholder image/emoji

4. **Experience Component** (`components/Experience.tsx`):
   - Update the `jobs` array with your work experience
   - Customize job descriptions and technologies

5. **Projects Component** (`components/Projects.tsx`):
   - Update the `projects` array with your projects
   - Add GitHub and live demo links

6. **Contact Component** (`components/Contact.tsx`):
   - Update the email address

7. **Metadata** (`app/layout.tsx`):
   - Update the title and description

## Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates a `dist` folder with optimized production files.

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository to Vercel
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Other Deployment Options

- **Netlify**: Connect your GitHub repo and deploy (auto-detects Vite)
- **AWS Amplify**: Follow AWS Amplify deployment guide
- **GitHub Pages**: Use `vite-plugin-gh-pages` for easy deployment
- **Self-hosted**: Build with `npm run build` and serve the `dist` folder with any static hosting

## Technologies Used

- [React](https://react.dev/) - UI library
- [Vite](https://vitejs.dev/) - Build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations (optional)

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

Design inspired by [Brittany Chiang's portfolio](https://brittanychiang.com/).


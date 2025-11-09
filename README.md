# SURAAH Founders Collective

An interactive directory for the SURAAH Founders Collective that visualizes founders as colored dots on a map-like grid. Click on any dot to view detailed founder profiles with interests, professional information, and discover similar founders.

## Features

- Interactive map-like grid with animated colored dots representing founders
- Smooth profile modal with detailed founder information
- Interest tags displayed as category pills
- Smart founder matching based on shared location and interests
- Elegant, calm design with soft colors and smooth animations
- SURAAH founder profiles from around the world

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tech Stack

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (for animations)

## Usage

- Click on any colored dot to view a founder's profile
- The modal shows: photo, name, location, intro, profession, and interests
- Similar founders are shown at the bottom based on shared city or interests
- Click on similar founders to navigate to their profiles
- Press ESC or click outside the modal to close it

## Customization

To add your own founders, edit the `lib/members.ts` file. Each founder should have:

- id, name, location, city, country
- intro (short bio)
- profession (what they do)
- interests (array of interest tags)
- color (hex color for their dot)
- x, y (position on grid, 0-100)
- photo (URL to avatar image)

## License

MIT

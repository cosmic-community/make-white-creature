# Make White Creature

![App Preview](https://imgix.cosmicjs.com/5f7203c0-ef91-11f1-b0db-0f692a05f0ba-autopilot-photo-1534088568595-a066f410bcda-1796354307571.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A whimsical, animated storytelling site. A soft white creature laughs, picks Cosmic AI over greedy apps, and then peanut butter rains from the sky. All story content is managed in [Cosmic](https://www.cosmicjs.com).

## Features
- 🎬 Sequential story player, ordered by `scene_number`
- ⌨️ Keyboard arrow navigation and progress dots
- 🌦️ Animated weather overlays: None, Sunshine, Regular Rain, and Peanut Butter Rain
- 🐾 Characters gallery with signature-color accents
- 📖 Character pages that list every scene the character appears in
- 📱 Fully responsive, cartoonish UI
- 👀 Draft preview support

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b1230d8b1a2a84a58f26346&clone_repository=6b12328ab1a2a84a58f263f7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Make the white creature say hahaha I'll use cosmic ai then instead of those greedy apps then peanut butter rain from the sky"

### Code Generation Prompt

> A playful, animated storytelling website for "Make White Creature." It presents a short animated story told in sequential Scenes featuring Characters. Pages: (1) Home with a hero introducing the White Creature and a "Start the story" button; (2) a Story/Scenes view that plays scenes in order by scene_number, showing each scene's background image, the speaking character's avatar and name, dialogue in a speech bubble, and a visual weather effect overlay based on weather_effect (None, Sunshine with warm glow, Regular Rain with animated raindrops, Peanut Butter Rain with animated brown sticky blobs falling); include next/previous navigation and keyboard arrow support; (3) a Characters page listing each character with avatar, name, signature color accent, and personality; (4) individual character detail pages listing the scenes they appear in. Style: whimsical, cartoonish, soft white creature mascot vibes, rounded fonts, character signature colors used as accents, fully responsive.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- [Next.js 16](https://nextjs.org) (App Router)
- React 19
- TypeScript
- Tailwind CSS
- [Cosmic](https://www.cosmicjs.com) via `@cosmicjs/sdk` ([docs](https://www.cosmicjs.com/docs))
- Bun

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket that contains the `characters` and `scenes` object types

### Installation
```bash
bun install
```

Set these environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

Then start the dev server:
```bash
bun run dev
```

## Cosmic SDK Examples
```ts
// Fetch scenes with their connected characters
const { objects } = await cosmic.objects
  .find({ type: 'scenes' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch the scenes for one character
const { objects: scenes } = await cosmic.objects
  .find({ type: 'scenes', 'metadata.character': characterId })
  .depth(1)
```

## Cosmic CMS Integration
- **Characters**: `name`, `avatar`, `signature_color`, and `personality`.
- **Scenes**: `scene_number`, `character` (object relationship), `dialogue`, `weather_effect`, `background_image`, and `animation_notes`.
- Scenes are sorted manually by `scene_number`.
- Weather values are matched loosely, so values such as "Peanut Butter Rain" map to the correct animation.

## Deployment Options
- **Vercel**: Import the repository and set the three Cosmic environment variables.
- **Netlify**: Use the Next.js runtime and set the same environment variables.
<!-- README_END -->
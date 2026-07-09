# AI Design Guidelines (Inspired by Impeccable)

When writing or modifying frontend code (React, HTML, CSS, Tailwind) in this project, you MUST strictly adhere to the following UI/UX design rules to ensure a premium, modern, and polished interface.

## 1. Typography & Text
- **Avoid Overused Fonts:** Do NOT use standard AI defaults like `Inter`, `Roboto`, or `Space Grotesk`. Use the project's primary font (`Outfit` or similar modern sans-serif).
- **No Gradient Text:** Do NOT use `bg-clip-text` with gradients for text (e.g., `text-transparent bg-gradient-to-r`). Use solid colors that contrast well with the background.
- **Contrast Check:** Avoid using gray text (`text-gray-*`) on colored backgrounds (e.g., `bg-green-50`). Text on colored backgrounds should be a much darker shade of that color (e.g., `text-green-900`) or white/near-white.

## 2. Layout & Borders
- **No "AI Tells" Side Borders:** Do NOT use thick colored borders on one side of a card or list item (e.g., `border-l-4 border-primary`). It is a classic AI-generated look. Use subtle background colors or thin full borders instead.
- **Nested Cards:** Avoid deeply nested cards (cards within cards). Use spacing, dividers, or subtle background changes to group content instead of borders/shadows everywhere.

## 3. Animations & Interactions
- **No Bounce Easing:** Do NOT use bouncy animations (e.g., Tailwind's `animate-bounce` or elastic easings). Real objects decelerate smoothly. Use exponential easing (`ease-out`) and subtle translation/scaling (`-translate-y-1`, `scale-105`) on hover.
- **Micro-interactions:** Add smooth `transition-all duration-300` to interactive elements.

## 4. Colors & Aesthetics
- **Avoid Generic Colors:** Use curated color palettes. Avoid pure Red, Blue, Green unless it is a strict alert/success message.
- **Premium Feel:** Emphasize glassmorphism (where appropriate), subtle blur effects, and adequate whitespace.

Follow these rules on every UI component you touch.

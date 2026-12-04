# Portfolio image slots

The website has framed placeholders ready for these assets. Add your image files to `public/images/`, then replace the matching placeholder element in `src/main.ts` with an `<img>` using the same container and `object-fit: cover`.

- Hero portrait: `yatharth-portrait.webp` — portrait crop, roughly 4:5. Slot: `data-image-slot="hero-portrait"`.
- RFP Intelligence Platform: `rfp-intelligence.webp` — interface or project visual, roughly 16:10. Slot: `data-image-slot="rfp-intelligence"`.
- Brain-computer interface: `bci-als.webp` — device or project visual, roughly 16:10. Slot: `data-image-slot="bci-als"`.
- Coding practice platform: `coding-platform.webp` — interface visual, roughly 16:10. Slot: `data-image-slot="coding-platform"`.

Use optimized WebP/AVIF images and provide descriptive alt text. The current placeholder art remains visible until each image is added.

# Soleil Salade — company profile website

Open this folder in VS Code and run index.html with the "Live Server" extension (or double-click it).

- index.html    : all content and text
- css/style.css : colours are at the top (:root), then layout. Phone layout is in the @media blocks at the bottom
- js/main.js    : mobile menu, menu tiles, parallax, Vanta fog, Lottie sun, social placeholder pages
- assets/img/   : photos (WebP). Replace a file with the same name to swap a photo
  person.webp, chicken.webp, caesar.webp, acai.webp, yogurt.webp, rainbow.webp = transparent cutouts
  tofu.webp, stack.webp, girl.webp, salad-bar.webp = normal photos
- assets/fonts/ : fonts are bundled (no Google Fonts needed)

Performance: images are WebP with width/height set, below-the-fold images load lazily,
Vanta (3D fog) only loads on capable desktops, and spinning bowls pause when off screen.
Vanta and Lottie load from cdnjs, so the sun animation and fog need an internet connection.

Social buttons point to #instagram, #tiktok, #grabfood, #gofood. Replace the href with real links.

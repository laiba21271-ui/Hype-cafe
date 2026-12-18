HYPE CAFE RESPONSIVE WEBSITE FILES

1. Replace your existing index.html, about.html, gallery.html, menu.html and file.css with these versions.
2. Add site.js to the same folder as the HTML files.
3. Keep your existing image files (logo.png, hero-pic.png, photo*.webp, burger.webp, caramel image, etc.) in the same folder. The CSS uses their existing filenames.
4. Upload all files to the root of the GitHub repository and commit.

Important:
- The menu page currently lists only the four items and prices already shown on your homepage. Add the rest of your real menu items by copying a .menu-card and changing its name, price, image class and data-search words.
- The original gallery.html referred to gallery.js, but that file was not among the uploaded files. This package keeps that existing script reference so your Firebase gallery/review feature can continue only if you also upload your working gallery.js. The shared site.js does not replace Firebase functionality.
- The mobile menu and site-wide search work without Firebase. Search filters the menu page and takes searches from other pages to menu.html?q=...
- The pop-up opens when a menu card is clicked; the toast gives search feedback.

SWAPNIL & SAUMYA — WEDDING INVITATION WEBSITE
=============================================

READY TO HOST
-------------
Upload the contents of this folder to the public web root of your hosting
account (for example, public_html/). Keep the folder structure unchanged.
Open index.html to preview locally, or visit your hosted domain.

FILES
-----
index.html             Main editable invitation page
assets/css/style.css   All page styling and responsive layout
assets/fonts/          Local font files and font declarations
assets/js/             Editable JavaScript modules and interactions
assets/media/          Local images, video, audio, and decorative artwork

EDITING
-------
1. Open index.html in a code editor (VS Code, Notepad++, etc.).
2. Edit the names, event text, dates, venue, contact details, and map link
   directly in the HTML.
3. The countdown target is the data-countdown attribute on #countdown.
   Use an ISO date/time with the correct timezone, e.g.
   2027-01-26T17:15:00+05:30
4. Edit assets/css/style.css to change colours, typography, spacing, and layout.
5. Edit assets/js/config.js for animation timing and effects.
6. Replace media files in assets/media/ with your own files, keeping the
   filenames unchanged, or update the corresponding src/url references.

INTERACTIONS
------------
- Envelope opening video and Skip control
- Background music toggle
- Floating lantern and falling petal effects
- Scroll reveal and hero parallax
- Wedding countdown
- Click-to-release wish lanterns

HOSTING NOTES
-------------
- This is a static HTML/CSS/JavaScript website. No PHP, database, build step,
  or Node.js server is required.
- Use HTTPS hosting for best browser compatibility.
- Browsers generally require a user tap before audio can play; music begins
  from the invitation-opening interaction.
- If you replace the video or audio, keep the file formats browser-friendly.
- The included map link opens Google Maps in a new search.

The website uses locally bundled assets and does not depend on the original
template domain for its page scripts, images, fonts, video, or audio.

LANTERN DISPLAY FIX (latest update)
- Corrected the lantern image URL in effects.js and wishes.js to the local
  assets/media/images/template-2/lantern.webp path.
- Ensured generated lantern images are not lazy-loaded.
- Raised the decorative lantern layer above the scene wash while keeping it
  behind the invitation text.
- Kept lantern artwork visible for visitors who prefer reduced motion.

SOCIAL MEDIA SHARING (IMPORTANT)
--------------------------------
The page now includes Open Graph tags for WhatsApp, Facebook and LinkedIn,
and a large-image card for X/Twitter. The social preview artwork is bundled
at assets/media/og-cover.jpg (1200 x 630) and shows the correct wedding date.

BEFORE SHARING THE LINK AFTER HOSTING:
1. Open index.html in a text editor.
2. Search for YOUR-DOMAIN.com and replace EVERY occurrence with the final
   public domain, without adding a second https://. Example:
   https://invitation.example.com/
   https://invitation.example.com/assets/media/og-cover.jpg
3. Upload the edited index.html and all website files to HTTPS hosting.
4. Test the public URL with the relevant platform's preview/debug tool.
   WhatsApp/Facebook may cache an old preview; request a re-scrape or wait
   for their cache to refresh after changing the image or metadata.

NOTES ABOUT SOCIAL APPS:
- WhatsApp, Facebook and LinkedIn can show a link preview using the metadata.
- Instagram does not normally create a clickable website preview from an
  ordinary caption link. Put the website URL in the profile bio or use an
  eligible Story link sticker.
- The social preview cannot be fetched while the site is only on your local
  computer. The site must be publicly reachable over HTTPS first.
- Instagram/WhatsApp in-app browsers may restrict autoplay. Music therefore
  starts only after the visitor taps the invitation, as designed.
- Some browsers may reduce decorative animation to save battery or when the
  visitor has enabled reduced motion. The invitation content remains usable.

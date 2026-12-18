TAP COUNTER — QUICK SETUP

1. Unzip this folder.
2. Copy the CONTENTS of this folder into the root of your GitHub repository
   (Sample-App), keeping the icons folder.
3. Commit and push/sync the changes using GitHub Desktop.
4. Wait for GitHub Pages to update, then open:
   https://moaxoam.github.io/Sample-App/
5. On Android Chrome, open the three-dot menu and choose Install app
   (or Add to Home screen if that is the option shown).

TESTING ON YOUR PC
- Open the project folder in VS Code.
- Right-click index.html and choose "Open with Live Server".
- The counter works in the browser. Service-worker/offline testing requires
  localhost (Live Server is suitable) or HTTPS hosting.

WHAT IT DOES
- + Add increases the count.
- − decreases the count.
- Reset returns it to zero.
- The count is saved in this browser/device using localStorage.
- The service worker caches the app files for offline use.

NOTE
This is a simple proof of concept, not a secure place for sensitive data.
The counter is stored separately by each browser/device; it does not sync.

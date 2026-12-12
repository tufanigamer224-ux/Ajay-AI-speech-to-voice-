AJAY S TO V — VOXORA AI VOICE STUDIO PACKAGE

Your uploaded Ajay S to V ZIP contained a single placeholder user.html page. This package replaces that placeholder with the complete Voxora AI Voice Studio user app and adds the admin panel and Node.js server integration.

FILES
- index.html: main app entry point (opens the voice studio)
- user.html: user app page
- admin.html: Firebase-authenticated admin panel
- server.js: Node.js server and ElevenLabs Adam text-to-speech endpoint
- package.json: Node.js start configuration
- database.rules.json: Firebase Realtime Database rules template
- rules_setup.json: setup notes

FEATURES
- Text-to-speech using browser/device voices
- ElevenLabs Adam MP3 generation through the server endpoint /api/tts
- MP3 playback and download, text download, speech-to-text where supported
- Firebase email/password sign-in and synced voice history/presets
- Admin settings for app availability, voice options, character limit, announcement and presets
- Responsive mobile-friendly interface

DEPLOYMENT
1. Deploy this folder as a Node.js service (Node 18 or newer), not as static-only hosting.
2. Build command: npm install
3. Start command: npm start
4. Add ELEVENLABS_API_KEY as a secret environment variable in your hosting dashboard. Never put the key in HTML or upload it to GitHub.
5. Set up Firebase Authentication (Email/Password) and Realtime Database.
6. Create the admin account, copy its Firebase Auth UID, and set /adminConfig/adminUid to that UID in Realtime Database.
7. Review database.rules.json carefully and back up existing rules/data before publishing. Do not overwrite rules on a live project without checking compatibility.

OPEN
- Main page: /
- User app: /user.html
- Admin panel: /admin.html

IMPORTANT
The uploaded starter ZIP did not contain a Firebase configuration. The prior integrated Voxora AI project files are used here; check the Firebase config in index.html, user.html and admin.html before deployment and replace it with your own project's config if needed. The ElevenLabs API key is not included. Add your own key privately as ELEVENLABS_API_KEY in Render (or another Node host).

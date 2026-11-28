# RAKHI AI — starter

A small Android-friendly Progressive Web App with Hindi voice input, spoken replies, and an AI chat backend.

## 1. Run locally
- Install Node.js 20 or newer.
- In this folder run `npm install`
- Set `OPENAI_API_KEY` in your environment.
- Run `npm start` and open `http://localhost:3000`.

## 2. Push to GitHub
Create a new empty GitHub repository. Upload these project files or use:
```bash
git init
git add .
git commit -m "Create RAKHI AI starter"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## 3. Deploy on Render
- Create a **Web Service** and connect the GitHub repository.
- Runtime: Node.
- Build command: `npm install`
- Start command: `npm start`
- Add environment variable `OPENAI_API_KEY` with your own API key.
- Optional: set `OPENAI_MODEL` to a model available to your API account.
- Deploy. Open the Render URL on Android Chrome.

## 4. Install on Android
Open the deployed HTTPS URL in Chrome. Use the browser menu → **Add to Home screen** or **Install app**.

## Notes
- Never put your API key in `public/` files or commit it to GitHub.
- Browser speech recognition support varies. Chrome on Android is recommended; voice input may require microphone permission and internet.
- The app cannot silently wake on a locked phone or control every phone feature. Those capabilities require a native Android app and explicit permissions/integrations.
- AI API usage may incur charges. Keep your API key private and configure usage limits.

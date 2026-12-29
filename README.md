# WISAM Religions Encyclopedia

A React + TypeScript + Vite encyclopedia frontend served by an Express application. Firebase is used for application data/authentication, and the Express API provides the Gemini-powered research endpoint.

## Run locally

1. Install Node.js 22.14.0 or newer in the Node 22 line.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env` file based on `.env.example` and set `GEMINI_API_KEY`.
4. Start the development server:

   ```bash
   npm run dev
   ```

## Deploy to Render (Free)

The repository includes a `render.yaml` Blueprint for a Render **Web Service**.

1. Sign in to [Render](https://render.com/).
2. Choose **New + → Blueprint** and connect this GitHub repository, or create a **Web Service** from the repository.
3. If creating the service manually, use:
   - Branch: `main`
   - Runtime: Node
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Health check path: `/api/health`
   - Instance plan: Free
4. In the Render service Environment settings, add `GEMINI_API_KEY` with your private Gemini API key. Never commit the real key to GitHub.
5. Deploy. The service listens on Render's `PORT` environment variable and binds to `0.0.0.0`.

The Express server serves the Vite production build from `dist/` and exposes the research endpoint at `POST /api/research`.

## Health check

After deployment, open:

```
https://YOUR-SERVICE.onrender.com/api/health
```

A healthy service returns JSON with `status: "ok"`.

## Important notes

- The free Render web service may spin down after inactivity and take some time to wake up on the next visit.
- Firebase must be configured separately in the Firebase Console. Review Firestore security rules, Authentication providers, authorized domains, and Storage rules before public launch.
- Set the Gemini API key in Render's environment variables, not in frontend code, GitHub files, or public configuration.
- A successful deployment does not by itself validate all Firebase permissions or the quality/accuracy of encyclopedia content.

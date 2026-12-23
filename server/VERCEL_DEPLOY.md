# Deploy InterviewForge to Vercel

Create two Vercel projects from this GitHub repository, both tracking `main`:

1. **Client project**: set Root Directory to `client`, Framework Preset to Vite, Build Command to `npm run build`, and Output Directory to `dist`.
2. **API project**: set Root Directory to `server`, Framework Preset to Other, and leave the build and output directory empty. Vercel detects `server.js` as the Express entry point.

Set API environment variables on the API project: `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `JDOODLE_CLIENT_ID`, and `JDOODLE_CLIENT_SECRET`. Set `CLIENT_ORIGIN` to the client production URL.

Set client environment variables on the client project: `VITE_API_URL` to the API production URL and `VITE_GOOGLE_CLIENT_ID` to the Google OAuth client ID. Redeploy the client after setting these values because Vite embeds them in the build.

In Google Cloud Console, add the client production URL as an Authorized JavaScript origin. In MongoDB Atlas Network Access, permit connections from the API deployment.

After both deployments finish, test registration, login, resume upload, interview start/completion, and DSA runs for Python, C++, and Java. JDoodle credentials must be present on the API project; never put the client secret in the client project.

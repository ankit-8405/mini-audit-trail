# Mini Audit Trail Generator

A full-stack application that tracks text changes with custom diff logic.

## Features
- Real-time text editing with version tracking
- Custom word-level diff algorithm (added/removed words)
- Timestamp tracking for each version
- Clean, responsive UI

## Tech Stack
- Frontend: React (vanilla, no build tools)
- Backend: Node.js + Express
- Storage: In-memory (suitable for demo/testing)

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the server:
```bash
npm start
```

3. Open browser at `http://localhost:3000`

## Deployment to Render

### Backend Deployment
1. Create new Web Service on Render
2. Connect your repository
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Deploy

### Frontend
The frontend is served as static files from the `/public` directory by the Express server, so no separate deployment needed.

## API Endpoints

- `POST /save-version` - Save a new version with diff analysis
- `GET /versions` - Retrieve all versions

## Custom Diff Logic

The application implements custom word-level diff detection:
- Splits text into words
- Identifies added words (present in new, absent in old)
- Identifies removed words (present in old, absent in new)
- Counts total changes
- Generates human-readable summary

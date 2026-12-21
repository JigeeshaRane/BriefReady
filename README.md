# BriefReady

**Turn vague client requests into clear, actionable project briefs.**

BriefReady is an AI-powered tool that helps freelancers and small teams understand unclear project requests before starting work. It analyses a client's request and organises the information into confirmed requirements, unclear points, missing decisions, a deliverables checklist, and questions to ask the client.

## Features

- **AI-powered request analysis:** Converts natural-language project requests into structured briefs.
- **Confirmed requirements:** Identifies what the client explicitly requested and includes supporting wording.
- **Unclear requirements:** Highlights vague or ambiguous statements that need clarification.
- **Missing decisions:** Identifies important project details that have not yet been specified.
- **Deliverables checklist:** Suggests practical deliverables for client confirmation.
- **Prioritised client questions:** Organises questions by essential, important, and optional priority.
- **Editable results:** Allows users to edit the generated brief.
- **Copy functionality:** Copies the brief for reuse and sharing.

## Technology Stack

- React
- JavaScript
- Vite
- Node.js
- Express
- Google Gemini API
- CSS

## How It Works

1. The user enters a client's project request.
2. The React frontend sends the request to the Express backend.
3. The backend sends the request to the Gemini API with structured analysis instructions.
4. The AI returns structured results.
5. BriefReady displays the results in editable sections for human review.

## Run Locally

### Requirements
- Node.js and npm
- A Google Gemini API key

### Installation

Clone the repository and enter the project folder:

```bash
git clone https://github.com/JigeeshaRane/BriefReady.git
cd BriefReady
npm install
```

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend in one terminal:

```bash
npm run server
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open the local address shown by Vite, normally:

`http://localhost:5173`

## Limitations

- AI-generated analysis may contain mistakes or incomplete interpretations.
- Users should review and confirm the generated brief before relying on it.
- Analysis requires a working internet connection and a valid Gemini API key.
- The current version does not retain project history between sessions.

## Planned Improvements for Round 3

1. **Reanalysis using client answers:** Allow users to add client responses and update the brief.
2. **Dependency and conflict detection:** Identify requirements that depend on one another or contradict each other.
3. **Export and version history:** Support downloadable briefs and tracking of previous versions.

## Development and AI Disclosure

BriefReady was developed by an individual participant. Google Gemini API is used for AI-powered request analysis. React, Vite, Express, and other listed technologies are used in the implementation.

AI-generated analysis is reviewed by the user; it is not a substitute for client confirmation.

## Repository

https://github.com/JigeeshaRane/BriefReady

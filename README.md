# AlphaLens UI

Angular multi-app workspace for the AlphaLens platform. Designed as a **separate repository** from the backend services.

<img width="2160" height="1380" alt="watchlist" src="https://github.com/user-attachments/assets/55e24d9d-aae8-42b8-87df-d801cba17cd0" />


<img width="2160" height="1410" alt="dashboard-mockup-v2" src="https://github.com/user-attachments/assets/d267a88b-7b02-4d4b-a40e-401e20d54646" />

## Apps

| Project | Path | Description |
|---------|------|-------------|
| `alphalens-web` | `projects/alphalens-web` | Main user app: watchlist, today's movers, LLM insights |

## Run

```bash
npm install
npm start        # serves alphalens-web on http://localhost:4200, proxies /api → localhost:8081
```

## Adding another app to this workspace

```bash
ng generate application admin-portal --style=css --routing
ng serve admin-portal --port 4201
```

Shared code (models, API clients, UI components) can be extracted into a library:

```bash
ng generate library shared
```

## Making this its own repo

This folder has its own `.gitignore` and no dependency on the backend repo's files. To split it out:

```bash
# move the folder next to the backend repo, then:
cd alphalens-ui
git init && git add . && git commit -m "Initial commit: AlphaLens UI workspace"
```

The backend repo then adds `alphalens-ui/` to its `.gitignore` (or you simply move the folder out entirely — recommended).

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="media/profitpeek_logo_mark_light_transparent.png">
  <img src="media/icon.png" alt="Profit Peak logo" width="110">
</picture>

# Profit Peak

**A containerized full-stack app that deploys itself to Azure when a pull request is merged.**

[![CI](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/ci.yml)
[![Deploy backend](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/deploy-backend.yml/badge.svg?branch=master)](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/deploy-backend.yml)
[![Deploy frontend](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/deploy-frontend.yml/badge.svg?branch=master)](https://github.com/SalmanFairouz/ProfitPeek/actions/workflows/deploy-frontend.yml)

**[Open the live app](https://black-mud-052f7db00.6.azurestaticapps.net)** · [Pipeline](#the-pipeline) · [Architecture](#architecture-in-production) · [Decisions](#decisions-and-why) · [Run it locally](#run-it-locally)

</div>

<!-- VIDEO: on GitHub, edit this file, put the cursor on the empty line below, and drag the MP4 in. -->

The app is simple: upload a financial PDF, AI extracts the income statement, and you review it and save it as a report. This repo is mainly about what surrounds it: **Docker, CI/CD and Azure**.

> The backend scales to zero when nobody is using it, so the first login can take a few extra seconds. Accounts are limited to 2 uploads of up to 5 pages each.

## The pipeline

<img src="media/pipeline.svg" alt="A pull request must pass npm audit and two image builds before it can merge. The merge then starts the backend and frontend deploys side by side." width="100%">

Nobody copies files to a server or clicks through the Azure portal to release a change.

| Workflow | Runs on | What it does |
|---|---|---|
| [`ci.yml`](.github/workflows/ci.yml) | Pull requests and merges | Fails on high or critical vulnerabilities in production packages, then builds both Docker images from scratch |
| [`deploy-backend.yml`](.github/workflows/deploy-backend.yml) | Merges only | Builds the image, pushes it to GHCR, logs in to Azure with OIDC and updates the container app |
| [`deploy-frontend.yml`](.github/workflows/deploy-frontend.yml) | Merges only | Builds the React app with Vite and uploads the files to Azure Static Web Apps |

## Architecture in production

<img src="media/architecture.svg" alt="The browser loads static files from Azure Static Web Apps and calls the Express API on Azure Container Apps, which uses Neon Postgres and the Claude API." width="100%">

The same app runs in two places, with different pieces around it:

| Piece | On a laptop (Docker Compose) | In production |
|---|---|---|
| Frontend | nginx container | Azure Static Web Apps |
| Backend | Node container | Azure Container Apps, from the same Dockerfile |
| Database | Postgres container with a volume | Neon (managed Postgres) |
| Secrets | `.env.docker`, never committed | Container Apps secrets |

## Decisions and why

| Decision | Why |
|---|---|
| **OIDC login for the backend deploy** | Each run gets a short-lived token, and Azure only accepts it from this repo's `master` branch, so no Azure password is stored. The frontend deploy still uses a deployment token, kept in GitHub secrets. |
| **The pipeline's role covers one container app** | If a workflow were compromised, it could not delete or change the rest of the resource group. |
| **Images tagged with the commit ID** | Every running version can be traced back to the exact code that built it. |
| **Secrets injected at runtime** | The backend image is public, so it contains no keys. |
| **Backend container runs as a non-root user** | It limits what an attacker could do from inside the container. |
| **Static hosting for the frontend** | A built React app is only files, so there is no web server to run or patch. |
| **Scale to zero, with a maximum of one replica** | A demo should cost close to nothing when idle, and a traffic spike should not create a surprise bill. The trade-off is a slower first request. |

## Run it locally

You need Docker, plus an Anthropic API key if you want to test PDF extraction.

```bash
git clone https://github.com/SalmanFairouz/ProfitPeek.git
cd ProfitPeek
cp .env.docker.example .env.docker    # then set JWT_SECRET and ANTHROPIC_API_KEY
docker compose up -d --build
```

The first time only, create the tables and a local demo account:

```bash
docker compose exec backend npx prisma migrate deploy
docker compose exec backend node prisma/seed.js
```

Open **http://localhost:3000** and log in with `demo@profitpeak.dev` / `demopass123`. This account only exists in your local database.

## What's next

- **Automated tests in CI.** Today CI proves that the images build and no known high or critical vulnerabilities ship in production packages, not that the app logic is correct.
- **Terraform**, so the Azure resources are defined in code instead of created in the portal.
- **Database migrations in the pipeline.** They are applied by hand for now.

## Tech stack

**Infrastructure:** Docker, Docker Compose, GitHub Actions, GHCR, Azure Container Apps, Azure Static Web Apps, Neon<br>
**App:** React, Vite, Tailwind CSS, Node.js, Express, Prisma, PostgreSQL, Claude API

---

Built by **Salman Fairouz**, Computer Engineering student in Kuwait, focused on cloud and infrastructure.

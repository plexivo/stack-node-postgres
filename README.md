# Node.js + Postgres

[![Deploy to Plexivo](https://www.plexivo.io/deploy-button.svg)](https://cloud.plexivo.io/new?stack=node-postgres&utm_source=github&utm_medium=readme&utm_campaign=stacks&utm_content=stack-node-postgres)

A small task list that saves its data from the first minute. On [Plexivo](https://www.plexivo.io) one approval creates the app and its Postgres database, connects them over TLS and gives it an HTTPS address. 14-day free trial, no credit card.

## Make it yours

Edit `server.js`, push to your own repository, and choose it as the app's source in the Plexivo console.

## What it reads

Plexivo sets `DATABASE_URL` and `DATABASE_CA_CERT` when the app is connected. The app listens on port 8080 (or `$PORT`) and answers `/healthz` for health checks.

## Run it on your computer

```bash
docker build -t my-app .
docker run --rm -p 8080:8080 -e DATABASE_URL=postgresql://user:password@host:5432/app my-app
```

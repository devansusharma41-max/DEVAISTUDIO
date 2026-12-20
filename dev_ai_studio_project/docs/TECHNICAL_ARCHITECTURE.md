# Technical Architecture (proposed)

## Web
- Next.js + TypeScript
- Responsive UI and accessible components
- Customer app, checkout, project editor, account pages, admin dashboard

## Android
- Kotlin + Jetpack Compose
- Same authenticated backend API as web
- Secure token storage and deep links for payment status

## Backend
- Python FastAPI
- PostgreSQL for users, plans, projects, payment requests, entitlements and audit logs
- Redis + Celery/RQ for asynchronous generation jobs
- S3-compatible object storage for uploads, exports, and private payment evidence
- FFmpeg for media processing
- WebSocket or polling for job progress

## AI generation
- GPU worker pool and provider adapters
- Evaluate candidate models such as Wan, LTX, or HunyuanVideo only after checking current license, commercial-use terms, hardware needs, and model availability.
- Model fallback system for compatible failures or capacity constraints
- Do not claim real generation until a provider/model is configured and tested.

## Deployment
- Web frontend: Vercel or equivalent
- API and workers: suitable backend/container hosting
- PostgreSQL and Redis managed services
- Private object storage
- GPU compute provider
- Monitoring, logs, backups, rate limits and alerts

## Security
- Server-side authorization for every admin operation
- Never trust client-side role flags
- Password hashing using a modern password-hashing algorithm
- Secrets stored in deployment secret manager / environment variables
- HTTPS, secure cookies/tokens, CSRF protection where applicable
- Rate limiting, input validation, upload scanning and signed private download URLs
- Backups and tested restore process

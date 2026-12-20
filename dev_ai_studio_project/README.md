# Dev AI Studio — Project Blueprint

This ZIP contains the consolidated product requirements and implementation blueprint for Dev AI Studio.

## Important status
This is a **planning/configuration starter pack**, not a finished production application. It does not yet contain a working AI video-generation engine, live database, payment verification integration, deployed website, or installable Android APK. Those require implementation, hosting, model/GPU providers, and secure account setup.

## Included
- Complete approved feature and product requirements
- Free / Pro / Premium plan rules
- QR-based manual payment workflow for every paid purchase
- Admin dashboard requirements and initial admin email configuration
- Web, Android, backend, storage, and AI infrastructure architecture
- Security checklist and environment-variable template

## Admin account
Initial admin email: `devansusharma41@gmail.com`

No password is stored in this ZIP. Set the admin password through a secure registration/invite flow or deployment secret manager. Never commit passwords, API keys, QR payment secrets, or `.env` files to GitHub.

## Suggested build order
1. Build and deploy the web frontend.
2. Implement secure authentication and admin role protection.
3. Implement subscription/catalog and QR payment request flow.
4. Implement admin approval/rejection and audit log.
5. Connect storage, job queue, GPU workers, AI models, and FFmpeg.
6. Build Android app against the same backend API.
7. Test payment, permissions, privacy, and production reliability before launch.

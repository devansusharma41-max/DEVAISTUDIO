# Payments and Admin Workflow

## Payment method — confirmed requirement
For **every paid purchase** in Dev AI Studio, show the owner's own UPI QR code instead of Razorpay or another payment gateway. This applies to:
- Pro and Premium subscriptions
- Paid AI tools
- Paid features and add-ons
- Future paid services

The QR asset must be uploaded/managed securely by the owner in Admin settings. Do not commit private payment credentials or sensitive account information to a public repository.

## Customer flow
1. Customer selects a paid plan, feature, or add-on.
2. Checkout displays the configured UPI QR code and exact payable amount.
3. Customer pays using their UPI app.
4. Customer submits the UTR / transaction reference number; payment screenshot is optional.
5. The purchase request is created with status `PENDING`.
6. The customer sees that verification is pending. Paid access is not activated yet.
7. Admin independently checks the bank / UPI account and chooses `APPROVE` or `REJECT`.
8. On approval, the system records the approver, timestamp, amount, reference, and purchase, then activates the relevant entitlement.
9. On rejection, the customer sees a rejection status and safe next-step guidance.

## Verification safeguards
- A screenshot alone is not proof of payment.
- Verify the credit in the actual bank / UPI account before approval.
- Prevent duplicate UTR submissions and duplicate entitlement activation.
- Log every approval/rejection with admin identity and timestamp.
- Never allow customers to approve their own requests.
- Protect uploaded screenshots and transaction references as private data.
- Add refund handling and reconciliation as an admin workflow.

## Admin account configuration
Initial admin email: `devansusharma@gmail.com`

The password supplied in chat is intentionally **not included** in this ZIP. Create/set the password through a secure password setup flow or secret manager. Store only a strong password hash in the authentication database. Require email verification and preferably MFA for administrators.

## Admin roles
- Owner / Super Admin: full access, including payment approval, plan configuration and admin management.
- Support Admin: support tickets and user assistance; no payment approval unless explicitly granted.
- Operations Admin: generation monitoring and model/provider settings; no access to secrets unless required.

## Admin screens
- Overview dashboard
- Users and roles
- Plans, prices, limits and entitlements
- Payment requests: Pending / Approved / Rejected
- Payment request detail with UTR, amount, plan/item, optional screenshot, timestamps
- QR code and UPI checkout settings
- Subscriptions and payment history
- Refunds
- AI models/providers and fallback settings
- GPU/server health and generation queue
- Failed jobs and retries
- Support tickets, bug reports and feature requests
- Fraud/abuse alerts
- Audit log

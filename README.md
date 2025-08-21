# Paystack Integration Demo

A Next.js application demonstrating secure payment processing using Paystack APIs.

## Features

- **Payment Initialization**: Initialize transactions using Paystack's Transaction API
- **Payment Verification**: Verify transaction status and details
- **Webhook Handling**: Process real-time payment notifications
- **Responsive UI**: Modern, mobile-friendly interface built with shadcn/ui
- **TypeScript**: Full type safety for all Paystack API interactions
- **Security**: HMAC signature verification for webhooks

## APIs Implemented

1. **Initialize Transaction API** (`/transaction/initialize`)
   - Creates payment sessions
   - Generates secure payment URLs
   - Handles customer data and metadata

2. **Verify Transaction API** (`/transaction/verify/{reference}`)
   - Confirms payment status
   - Retrieves transaction details
   - Validates payment completion

3. **Webhook Events** (`/webhook`)
   - Real-time payment notifications
   - Signature verification for security
   - Event handling for success/failure

## Setup Instructions

1. **Clone and Install**
   \`\`\`bash
   git clone <repository-url>
   cd paystackproj
   npm install
   \`\`\`

2. **Environment Variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Update `.env.local` with your Paystack credentials:
   \`\`\`
   PAYSTACK_SECRET_KEY=sk_test_your_secret_key
   PAYSTACK_PUBLIC_KEY=pk_test_your_public_key
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   \`\`\`

3. **Development**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Production Build**
   \`\`\`bash
   npm run build
   npm start
   \`\`\`

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables for Production
\`\`\`
PAYSTACK_SECRET_KEY=sk_live_your_live_secret_key
PAYSTACK_PUBLIC_KEY=pk_live_your_live_public_key
NEXT_PUBLIC_BASE_URL=https://your-unique-app.vercel.app
\`\`\`

## API Endpoints

- `POST /api/paystack/initialize` - Initialize payment
- `GET /api/paystack/verify?reference={ref}` - Verify transaction
- `POST /api/paystack/webhook` - Handle webhook events

## Security Features

- HMAC-SHA512 webhook signature verification
- Input validation and sanitization
- Secure API key handling
- HTTPS enforcement in production

## Testing

Use Paystack test cards for development:
- **Successful**: 4084084084084081
- **Declined**: 4084084084084081 (with CVV 408)
- **Insufficient Funds**: 4084084084084081 (with CVV 081)

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **UI**: shadcn/ui + Tailwind CSS
- **Language**: TypeScript
- **Payment**: Paystack APIs
- **Deployment**: Vercel

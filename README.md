# ChargeGuard PayPal Proxy

A Vercel serverless function that handles PayPal OAuth token exchange securely.

## Environment Variables

Set these in your Vercel dashboard:

- `PAYPAL_CLIENT_ID` - Your PayPal app client ID
- `PAYPAL_CLIENT_SECRET` - Your PayPal app client secret  
- `PAYPAL_ENVIRONMENT` - Either "sandbox" or "live" (defaults to "sandbox")

## Deployment

1. Push this code to a GitHub repository
2. Connect the repository to Vercel
3. Set the environment variables in Vercel dashboard
4. Deploy

## Usage

The deployed function will be available at:
`https://your-vercel-app.vercel.app/api/paypal-token-exchange`

### Request Format

```javascript
POST /api/paypal-token-exchange
Content-Type: application/json

{
  "code": "authorization_code_from_paypal",
  "redirect_uri": "your_redirect_uri"
}
```

### Response Format

```javascript
{
  "success": true,
  "tokenData": {
    "access_token": "...",
    "refresh_token": "...",
    "scope": "...",
    // ... other PayPal token data
  },
  "accountData": {
    "payer_id": "...",
    "email": "...",
    "name": "...",
    // ... other PayPal account data
  }
}
```

## Security

- PayPal credentials are stored securely as environment variables
- CORS is properly configured
- Only POST requests are allowed
- All errors are logged for debugging

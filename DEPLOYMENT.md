# PayPal Proxy Deployment Guide

## Step 1: Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   cd /Users/chimwemwegwamba/Downloads/ChargeGuard-PayPal-Proxy
   git init
   git add .
   git commit -m "Initial PayPal proxy setup"
   git branch -M main
   git remote add origin https://github.com/yourusername/chargeguard-paypal-proxy.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set environment variables in Vercel dashboard

3. **Set Environment Variables in Vercel:**
   - Go to your project dashboard in Vercel
   - Click on "Settings" tab
   - Click on "Environment Variables" in the sidebar
   - Add these variables:
     - `PAYPAL_CLIENT_ID` = `AVl3gZjxWwuaxlbMM2JYcoUstab4Tqlow59EyEEyGBpoqh24FQdgowzWqZb1MeHjb8dr0qzwx_zgbyRU`
     - `PAYPAL_CLIENT_SECRET` = `EDuTUwW3VO2SEByeT-D8RSLwInJ-lz6IsVHmdOVdVsiDCbBeDgWc_TG0tubnL78GSWDOYxc8VUblUn7d`
     - `PAYPAL_ENVIRONMENT` = `sandbox`
   - Make sure to set them for "Production", "Preview", and "Development" environments

4. **Deploy:**
   - Vercel will automatically deploy
   - Note the deployment URL (e.g., `https://chargeguard-paypal-proxy.vercel.app`)

## Step 2: Update Frontend

1. **Add to your .env file:**
   ```env
   VITE_PAYPAL_PROXY_URL=https://your-vercel-app.vercel.app/api/paypal-token-exchange
   ```

2. **Or update the code directly:**
   Replace the fallback URL in `PayPalOAuthSuccess.tsx` with your Vercel URL.

## Step 3: Test

1. **Test the proxy directly:**
   ```bash
   curl -X POST https://your-vercel-app.vercel.app/api/paypal-token-exchange \
     -H "Content-Type: application/json" \
     -d '{"code":"test","redirect_uri":"test"}'
   ```

2. **Test the full OAuth flow** in your app.

## Benefits

- ✅ **Serverless** - No server management needed
- ✅ **Secure** - PayPal credentials stored as environment variables
- ✅ **Scalable** - Vercel handles scaling automatically
- ✅ **Fast** - Global CDN distribution
- ✅ **Free** - Vercel has generous free tier

## Troubleshooting

- Check Vercel function logs in the dashboard
- Verify environment variables are set correctly
- Test the proxy URL directly with curl
- Check CORS settings if needed

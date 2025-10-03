import fetch from 'node-fetch';

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { code, redirect_uri } = req.body;

    if (!code || !redirect_uri) {
      return res.status(400).json({ 
        error: 'Missing required parameters: code and redirect_uri' 
      });
    }

    // Get PayPal credentials from environment variables
    const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
    const PAYPAL_CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET;
    const PAYPAL_ENVIRONMENT = process.env.PAYPAL_ENVIRONMENT || 'sandbox';

    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
      return res.status(500).json({ 
        error: 'PayPal credentials not configured' 
      });
    }

    // Determine PayPal API base URL
    const PAYPAL_BASE_URL = PAYPAL_ENVIRONMENT === 'live' 
      ? 'https://api.paypal.com' 
      : 'https://api.sandbox.paypal.com';

    // Exchange authorization code for access token
    const tokenResponse = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': `Basic ${Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`).toString('base64')}`
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: redirect_uri
      })
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error('PayPal token exchange failed:', errorText);
      return res.status(400).json({ 
        error: 'Token exchange failed', 
        details: errorText 
      });
    }

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
      console.error('PayPal OAuth token error:', tokenData.error_description);
      return res.status(400).json({ 
        error: tokenData.error_description || 'Token exchange failed' 
      });
    }

    // Get account details
    const accountResponse = await fetch(`${PAYPAL_BASE_URL}/v1/identity/oauth2/userinfo`, {
      headers: {
        'Authorization': `Bearer ${tokenData.access_token}`
      }
    });

    if (!accountResponse.ok) {
      console.error('Failed to get account details');
      return res.status(400).json({ 
        error: 'Failed to get account details' 
      });
    }

    const accountData = await accountResponse.json();

    // Return both token and account data
    res.status(200).json({
      success: true,
      tokenData,
      accountData
    });

  } catch (error) {
    console.error('PayPal proxy error:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      details: error.message 
    });
  }
}

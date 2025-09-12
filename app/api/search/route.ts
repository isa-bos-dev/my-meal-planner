// Import a tool from Next.js to create responses
import { NextResponse } from 'next/server';

// Create and export the function that will handle GET requests
export async function GET(request: Request) {
  // 1. Get the search query from the request URL
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  // 2. Access our secret API keys from environment variables
  const APP_ID = process.env.EDAMAM_APP_ID;
  const APP_KEY = process.env.EDAMAM_APP_KEY;
  const ACCOUNT_USER = process.env.EDAMAM_ACCOUNT_USER;
  
  if (!APP_ID || !APP_KEY) {
    return NextResponse.json({ error: 'API credentials are not configured' }, { status: 500 });
  }

  // 3. Construct the full URL to call the external Edamam API
  const edamamUrl = `https://api.edamam.com/api/recipes/v2?type=public&q=${query}&app_id=${APP_ID}&app_key=${APP_KEY}`;

  try {
    // --- Add headers to the fetch request ---
    const options = {
      headers: {
        'Edamam-Account-User': ACCOUNT_USER || '', // Use empty string if undefined
        'Content-Type': 'application/json',
      }
    };
    
    // Call the Edamam API, now including the required headers
    const response = await fetch(edamamUrl, options);
    const data = await response.json();

    // 4. If the call was successful, return the data back to our frontend
    return NextResponse.json(data);
    
  } catch (error) {
    // If something goes wrong with the fetch call itself
    console.error('Fetch Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
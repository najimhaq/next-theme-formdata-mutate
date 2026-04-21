// lib/fetcher.js
export async function fetcher(url, options = {}) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!res.ok) {
      // বিস্তারিত error message
      throw new Error(`HTTP error! status: ${res.status} - ${res.statusText}`);
    }

    const data = await res.json();
    console.log(`✅ Fetched from ${url}:`, data.length, 'items'); // Debugging
    return data;
  } catch (error) {
    console.error(`❌ Fetch error from ${url}:`, error.message);
    throw error; // Error re-throw করুন
  }
}

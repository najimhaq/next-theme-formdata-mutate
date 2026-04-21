// lib/api.js
import { fetcher } from '../../lib/fetcher';

export async function getposts() {
  try {
    const posts = await fetcher('https://jsonplaceholder.typicode.com/users');

    // Validate response
    if (!Array.isArray(posts)) {
      console.error('Posts is not an array!', posts);
      return []; // Empty array as fallback
    }

    console.log('📦 getposts returned:', posts.length, 'posts');
    return posts;
  } catch (error) {
    console.error('❌ getposts failed:', error);
    return []; // Return empty array instead of throwing
  }
}

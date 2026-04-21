'use client';
import { useProps } from '@/context/PropsContext';

export default function FeaturedPosts({ posts: propPosts }) {
  // Context থেকে বা props থেকে posts নিন
  const { posts: contextPosts } = useProps();
  const posts = propPosts || contextPosts;

  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <section className='container mx-auto px-6 py-16'>
      <h3 className='text-2xl font-bold text-center mb-10'>Featured Posts</h3>
      <div className='grid md:grid-cols-3 gap-8'>
        {posts.map((post) => (
          <div key={post.id} className='bg-white p-6 rounded-lg shadow'>
            <h4 className='font-semibold mb-2'>{post.title}</h4>
            <p className='text-gray-600'>{post.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

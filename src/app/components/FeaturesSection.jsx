export default function FeaturesSection() {
  return (
    <section className='container mx-auto px-6 py-16'>
      <h3 className='text-2xl font-bold text-center mb-10'>Features</h3>
      <div className='grid md:grid-cols-3 gap-8'>
        <div className='bg-white p-6 rounded-lg shadow text-center'>
          <h4 className='font-semibold mb-2'>Fast</h4>
          <p className='text-gray-600'>Quick and responsive design.</p>
        </div>
        <div className='bg-white p-6 rounded-lg shadow text-center'>
          <h4 className='font-semibold mb-2'>Reusable</h4>
          <p className='text-gray-600'>Use this layout in many projects.</p>
        </div>
        <div className='bg-white p-6 rounded-lg shadow text-center'>
          <h4 className='font-semibold mb-2'>Modern</h4>
          <p className='text-gray-600'>Clean and professional look.</p>
        </div>
      </div>
    </section>
  );
}

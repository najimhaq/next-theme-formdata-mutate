'use client';

import { useProps } from '@/context/PropsContext';
import {
  FaEnvelope,
  FaPhoneAlt,
  FaGlobe,
  FaBuilding,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { ContactFormModal } from '../components/contactForm/ContactFormModal';
import { createATask } from '@/lib/actions';

export default function PostsList() {
  const { userPosts } = useProps();

  if (!userPosts || userPosts.length === 0) {
    return (
      <div className='py-20 text-center text-gray-500 text-lg' role='status'>
        No team members available
      </div>
    );
  }

  const limitedPosts = userPosts.slice(0, 10);

  return (
    <section className='min-h-screen py-12 px-4 md:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header Section */}
        <div className='flex justify-center items-center mb-4'>
          <ContactFormModal createATask={createATask} />{' '}
          {/* aita AddTask video te */}
        </div>
        <div className='w-20 h-1 bg-indigo-500 mx-auto mt-4 mb-10 rounded-full'></div>

        <div className='text-center mb-12'>
          <h1 className='text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-teal-600 bg-clip-text text-transparent'>
            Team Members
          </h1>
          <p className='text-slate-500 mt-3 text-sm md:text-base max-w-2xl mx-auto'>
            Explore user profiles with contact and company details
          </p>
          <div className='w-20 h-1 bg-indigo-500 mx-auto mt-4 rounded-full' />
        </div>

        {/* Team Grid */}
        <ul className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
          {limitedPosts.map((user, index) => (
            <li key={user.id || index}>
              <article className='h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 group'>
                {/* User Header */}
                <div className='flex items-center gap-4 border-b border-slate-100 pb-4'>
                  <div className='flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-xl font-bold text-white shadow-md'>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className='flex-1'>
                    <h2 className='text-xl font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors'>
                      {user.name}
                    </h2>
                    <p className='text-sm text-slate-500'>@{user.username}</p>
                  </div>
                </div>

                {/* Contact Details */}
                <div className='mt-5 space-y-4 text-sm text-slate-700'>
                  <div className='flex items-start gap-3 hover:text-indigo-600 transition-colors'>
                    <FaEnvelope className='mt-0.5 text-indigo-500 flex-shrink-0' />
                    <a
                      href={`mailto:${user.email}`}
                      className='break-all hover:text-indigo-600 transition-colors'
                    >
                      {user.email}
                    </a>
                  </div>

                  <div className='flex items-start gap-3 hover:text-indigo-600 transition-colors'>
                    <FaPhoneAlt className='mt-0.5 text-indigo-500 flex-shrink-0' />
                    <a
                      href={`tel:${user.phone}`}
                      className='hover:text-indigo-600 transition-colors'
                    >
                      {user.phone}
                    </a>
                  </div>

                  <div className='flex items-start gap-3 hover:text-indigo-600 transition-colors'>
                    <FaGlobe className='mt-0.5 text-indigo-500 flex-shrink-0' />
                    <a
                      href={`https://${user.website}`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='hover:text-indigo-600 transition-colors break-all'
                    >
                      {user.website}
                    </a>
                  </div>

                  <div className='flex items-start gap-3 hover:text-indigo-600 transition-colors'>
                    <FaMapMarkerAlt className='mt-0.5 text-indigo-500 flex-shrink-0' />
                    <address className='not-italic'>
                      {user.address.street}, {user.address.suite},{' '}
                      {user.address.city}, {user.address.zipcode}
                    </address>
                  </div>

                  <div className='flex items-start gap-3 pt-2 border-t border-slate-100'>
                    <FaBuilding className='mt-0.5 text-indigo-500 flex-shrink-0' />
                    <div>
                      <p className='font-semibold text-slate-800'>
                        {user.company.name}
                      </p>
                      <p className='mt-1 text-xs text-slate-500 italic'>
                        &ldquo;{user.company.catchPhrase}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Footer Note */}
        {limitedPosts.length === 10 && userPosts.length > 10 && (
          <p className='text-center text-slate-400 text-sm mt-8'>
            Showing 10 of {userPosts.length} team members
          </p>
        )}
      </div>
    </section>
  );
}

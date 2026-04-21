'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  FaHome,
  FaUserFriends,
  FaRegCalendarAlt,
  FaChartBar,
} from 'react-icons/fa';
import { RiMenuUnfold2Fill, RiCloseLine } from 'react-icons/ri';
import useActivePath from '@/hook/useActivepath';

const ThemeSwitchToggle = dynamic(
  () =>
    import('../themeSwitch/ThemeSwitchToggle').then(
      (mod) => mod.ThemeSwitchToggle
    ),
  {
    ssr: false,
    loading: () => (
      <div className='h-10 w-10 rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900' />
    ),
  }
);

const navLinks = [
  { name: 'Home', path: '/', icon: FaHome },
  { name: 'About', path: '/about', icon: FaUserFriends },
  { name: 'Posts', path: '/posts', icon: FaRegCalendarAlt },
  { name: 'Contact', path: '/contact', icon: FaChartBar },
  { name: 'Login', path: '/login', icon: FaChartBar },
];

const Navbar = () => {
  const isActivePath = useActivePath();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/80'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8'>
        <Link
          href='/'
          className='text-xl font-extrabold tracking-tight text-slate-900 dark:text-white'
        >
          Posts
        </Link>

        <nav className='hidden items-center gap-2 md:flex'>
          {navLinks.map(({ name, path, icon: Icon }) => {
            const active = isActivePath(path);

            return (
              <Link
                key={path}
                href={path}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className='text-sm' />
                <span>{name}</span>
              </Link>
            );
          })}

          <div className='ml-2'>
            <ThemeSwitchToggle />
          </div>
        </nav>

        <div className='flex items-center gap-2 md:hidden'>
          <ThemeSwitchToggle />

          <button
            type='button'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen(!isOpen)}
            className='inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          >
            {isOpen ? (
              <RiCloseLine className='text-2xl' />
            ) : (
              <RiMenuUnfold2Fill className='text-2xl' />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className='border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/95'>
          <div className='flex flex-col gap-2'>
            {navLinks.map(({ name, path, icon: Icon }) => {
              const active = isActivePath(path);

              return (
                <Link
                  key={path}
                  href={path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                    active
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  <Icon className='text-base' />
                  <span>{name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;

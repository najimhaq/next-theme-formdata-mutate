'use client';

import { createContext, useContext, useState } from 'react';
const PropsContext = createContext(null);

export function PropsProvider({ children, initialData = [] }) {
  // console.log('📦 initialData received in Provider:', initialData);
  // console.log('📊 Total posts count:', initialData.length);
  // console.log('📝 First post:', initialData[0]);

  const [userPosts, setUserPosts] = useState(initialData);

  return (
    <PropsContext.Provider
      value={{
        userPosts,
        setUserPosts,
      }}
    >
      {children}
    </PropsContext.Provider>
  );
}

export function useProps() {
  const ctx = useContext(PropsContext);
  if (!ctx) {
    throw new Error('useProps must be used within PropsProvider');
  }
  return ctx;
}

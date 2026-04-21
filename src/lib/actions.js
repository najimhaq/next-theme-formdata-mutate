'use server';

import { formDataToObject } from './utils';

export const createATask = async (prevState, formData) => {
  const data = formDataToObject(formData);

  return {
    success: true,
    message: 'Task created successfully',
    data,
  };
};

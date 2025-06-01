import logger from '@/lib/logger';

import { API_PROJECTS } from '@/constants/env';

interface CreateProjectPayload {
  name: string;
  functions: string[];
  components: string[];
  image: File;
}

export async function createProject(data: CreateProjectPayload) {
  const token = localStorage.getItem('token');

  const formData = new FormData();
  formData.append('name', data.name);

  data.functions.forEach((func) => {
    formData.append('functions', func);
  });

  data.components.forEach((comp) => {
    formData.append('components', comp);
  });

  formData.append('prototype_image', data.image);

  try {
    const response = await fetch(`${API_PROJECTS}`, {
      method: 'POST',
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('เกิดข้อผิดพลาด');

    const result = await response.json();
    logger('ผลลัพธ์จาก API:', result);
    return result;
  } catch (error) {
    logger(error, 'ส่งข้อมูลไม่สำเร็จ:');
    throw error;
  }
}

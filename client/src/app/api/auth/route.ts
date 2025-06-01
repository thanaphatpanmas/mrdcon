import { API_AUTH } from '@/constants/env';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export async function registerUser(data: RegisterPayload) {
  const res = await fetch(`${API_AUTH}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Registration failed');
  }

  return res.json();
}

export async function loginUser(email: string, password: string) {
  const formBody = new URLSearchParams();
  formBody.append('username', email);
  formBody.append('password', password);

  const res = await fetch(`${API_AUTH}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: formBody.toString(),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || 'Login failed');
  }

  // * { access_token, token_type }
  return res.json();
}

export async function getMe() {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_AUTH}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error('ไม่สามารถโหลดข้อมูลผู้ใช้ได้');
  }

  return res.json();
}

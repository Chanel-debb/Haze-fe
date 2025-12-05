import { apiRequest } from "./api";

interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export async function registerUser(data: RegisterPayload) {
  return apiRequest('auth/signup/', 'POST', data);
}


export async function loginUser(data: LoginPayload) {
  return apiRequest('auth/login/', 'POST', data);
}
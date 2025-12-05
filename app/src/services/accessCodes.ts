import { apiRequest } from "./api";

export interface AccessCode {
  id: number;
  created_at: string;
  code_type: string;
  start_time: string;
  end_time: string;
  code: string | null;
  status: boolean;
}

export interface CreateAccessCodePayload {
  code_type: string;
  start_time: string;
  end_time: string;
}

export async function createAccessCode(data: CreateAccessCodePayload) {
  return apiRequest('access-codes/', 'POST', data);
}

export async function getAccessCodes(): Promise<AccessCode[]> {
  const response = await apiRequest('access-codes/', 'GET');
  return response.data as AccessCode[];
}

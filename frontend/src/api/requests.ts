import type { CreateRequestDto, Request } from '../types/index.js';

const API_BASE = '/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data as T;
}

export async function fetchRequests(): Promise<Request[]> {
  const response = await fetch(`${API_BASE}/items`);
  return handleResponse<Request[]>(response);
}

export async function createRequest(
  dto: CreateRequestDto
): Promise<Request> {
  const response = await fetch(`${API_BASE}/items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dto),
  });
  return handleResponse<Request>(response);
}

export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type Status = 'open' | 'in_progress' | 'completed' | 'closed';

export interface Request {
  id: string;
  equipmentName: string;
  equipmentType: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRequestDto {
  equipmentName: string;
  equipmentType: string;
  description: string;
  priority: Priority;
}

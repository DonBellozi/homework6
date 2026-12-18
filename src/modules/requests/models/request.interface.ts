export interface Request {
  id: string;
  equipmentName: string;
  equipmentType: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'completed' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

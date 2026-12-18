export class CreateRequestDto {
  equipmentName: string;
  equipmentType: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

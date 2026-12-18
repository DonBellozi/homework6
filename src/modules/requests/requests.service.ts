import { Injectable } from '@nestjs/common';
import { Request } from './models/request.interface';
import { CreateRequestDto } from './dto/create-request.dto';

@Injectable()
export class RequestsService {
  private readonly requests: Request[] = [];

  findAll(): Request[] {
    return this.requests;
  }

  create(createRequestDto: CreateRequestDto): Request {
    const now = new Date();
    const request: Request = {
      id: this.generateId(),
      ...createRequestDto,
      status: 'open',
      createdAt: now,
      updatedAt: now,
    };
    this.requests.push(request);
    return request;
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }
}

import {
  Controller,
  Get,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';


import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { Request } from './models/request.interface';

@Controller('items')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  findAll(): Request[] {
    return this.requestsService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createRequestDto: CreateRequestDto): Request {
    if (
        typeof createRequestDto?.equipmentName !== 'string' ||
        createRequestDto.equipmentName.trim().length === 0
    ) {
      throw new BadRequestException('Название оборудования не должно быть пустым');
    }

    if (
        typeof createRequestDto.equipmentType !== 'string' ||
        createRequestDto.equipmentType.trim().length === 0
    ) {
      throw new BadRequestException('Тип оборудования не должен быть пустым');
    }

    if (
        typeof createRequestDto.description !== 'string' ||
        createRequestDto.description.trim().length === 0
    ) {
      throw new BadRequestException('Описание проблемы не должно быть пустым');
    }

    return this.requestsService.create(createRequestDto);
  }
}

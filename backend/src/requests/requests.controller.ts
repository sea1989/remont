import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';

@Controller('api/requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async create(@Body() createRequestDto: CreateRequestDto) {
    return this.requestsService.sendRequest(createRequestDto);
  }
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../../common/guards/api-key.guard';
import { ReceiptsService } from '../receipts.service';
import { CreateReceiptDto } from './create-receipt.dto';
import { UpdateReceiptDto } from './update-receipt.dto';

@Controller('receipts')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class ReceiptsController {
  constructor(private readonly receiptsService: ReceiptsService) {}

  @Get()
  @UseGuards(ApiKeyGuard)
  findAll() {
    return this.receiptsService.findAll();
  }

  @Get(':id')
  @UseGuards(ApiKeyGuard)
  findOne(@Param('id') id: string) {
    return this.receiptsService.findOne(id);
  }

  @Post()
  @UseGuards(ApiKeyGuard)
  create(@Body() dto: CreateReceiptDto) {
    return this.receiptsService.create(dto);
  }

  @Post(':id')
  @UseGuards(ApiKeyGuard)
  createWithId(@Param('id') id: string, @Body() dto: CreateReceiptDto) {
    return this.receiptsService.create({ ...dto, receiptId: id });
  }

  @Patch(':id')
  @UseGuards(ApiKeyGuard)
  update(@Param('id') id: string, @Body() dto: UpdateReceiptDto) {
    return this.receiptsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(ApiKeyGuard)
  remove(@Param('id') id: string) {
    return this.receiptsService.remove(id);
  }
}

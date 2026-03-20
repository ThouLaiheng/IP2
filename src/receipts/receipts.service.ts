import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { CreateReceiptDto } from './dto/create-receipt.dto';
import { UpdateReceiptDto } from './dto/update-receipt.dto';
import { Receipt } from './entities/receipt.entity';

@Injectable()
export class ReceiptsService {
  constructor(
    @InjectRepository(Receipt)
    private readonly receiptRepo: Repository<Receipt>,
  ) {}

  async findAll() {
    return this.receiptRepo.find({ order: { issuedAt: 'DESC' } });
  }

  async findOne(receiptId: string) {
    const receipt = await this.receiptRepo.findOne({ where: { receiptId } });
    if (!receipt) throw new NotFoundException('Receipt not found');
    return receipt;
  }

  async create(dto: CreateReceiptDto) {
    if (dto.receiptId) {
      const existing = await this.receiptRepo.findOne({
        where: { receiptId: dto.receiptId },
      });
      if (existing) throw new ConflictException('Receipt ID already exists');
    }

    const receipt = this.receiptRepo.create({
      receiptId:
        dto.receiptId ??
        `receipt-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      issuedAt: new Date(dto.issuedAt),
      name: dto.name,
      price: dto.price,
    });

    try {
      return await this.receiptRepo.save(receipt);
    } catch (error) {
      const dbError = (
        error as QueryFailedError & { driverError?: { code?: string } }
      ).driverError;
      if (dbError?.code === '23505') {
        throw new ConflictException('Receipt ID already exists');
      }
      throw error;
    }
  }

  async update(receiptId: string, dto: UpdateReceiptDto) {
    const receipt = await this.findOne(receiptId);

    if (dto.issuedAt !== undefined) receipt.issuedAt = new Date(dto.issuedAt);
    if (dto.name !== undefined) receipt.name = dto.name;
    if (dto.price !== undefined) receipt.price = dto.price;

    return this.receiptRepo.save(receipt);
  }

  async remove(receiptId: string) {
    const receipt = await this.findOne(receiptId);
    await this.receiptRepo.remove(receipt);
    return { deleted: true, receiptId };
  }
}

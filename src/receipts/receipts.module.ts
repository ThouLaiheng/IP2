import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsModule } from 'src/notifications/notifications.module';
import { ReceiptsController } from './dto/receipts.controller';
import { Receipt } from './entities/receipt.entity';
import { ReceiptsService } from './receipts.service';
import { Module } from '@nestjs/common/decorators/modules/module.decorator';

@Module({
  imports: [TypeOrmModule.forFeature([Receipt]), NotificationsModule],
  controllers: [ReceiptsController],
  providers: [ReceiptsService],
})
export class ReceiptsModule {}

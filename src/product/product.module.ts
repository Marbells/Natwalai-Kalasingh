import { Module } from '@nestjs/common';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { UtilityModule } from '../shared/utility/utility.module'; // ดึงโมดูลส่วนกลางมา

@Module({
  imports: [UtilityModule], // ใส่ตรงนี้
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
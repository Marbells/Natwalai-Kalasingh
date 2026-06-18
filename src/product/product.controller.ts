import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProductService } from './product.service';
import { UtilityService } from '../shared/utility/utility.service';
import { GlobalHelperService } from '../shared/global-helper/global-helper.service';

@Controller('product')
export class ProductController {
  // รวม constructor ให้เหลืออันเดียวและใส่ครบ 3 เซอร์วิสแล้วครับ
  constructor(
    private readonly productService: ProductService,
    private readonly utilityService: UtilityService,
    private readonly globalHelperService: GlobalHelperService,
  ) {}

  @Get()
  getAllProducts(): string {
    return this.productService.findAll();
  }

  @Get('shared')
  getSharedData(): string {
    return this.utilityService.shareData();
  }

  // เพิ่มช่องทางทดสอบสำหรับระบบ Global ไว้ตรงนี้ครับ
  @Get('global')
  getGlobalData(): string {
    return this.globalHelperService.globalData();
  }

  @Post()
  createProduct(@Body() body: any): string {
    return this.productService.create(body);
  }

  @Put(':id')
  updateProduct(@Param('id') id: string, @Body() body: any): string {
    return this.productService.update(id, body);
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string): string {
    return this.productService.delete(id);
  }
}

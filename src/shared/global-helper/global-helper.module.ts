import { Module, Global } from '@nestjs/common'; // 1. เพิ่ม Global เข้ามาตรงนี้
import { GlobalHelperService } from './global-helper.service';

@Global() // 2. ใส่ @Global() ครอบไว้ตรงนี้ตามสไลด์หน้า 32
@Module({
  providers: [GlobalHelperService],
  exports: [GlobalHelperService], // 3. ส่งออกให้คนอื่นใช้
})
export class GlobalHelperModule {}

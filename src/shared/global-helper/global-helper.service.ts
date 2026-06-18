import { Injectable } from '@nestjs/common';

@Injectable()
export class GlobalHelperService {
  globalData(): string {
    return 'This is global data from Global Helper Service';
  }
}

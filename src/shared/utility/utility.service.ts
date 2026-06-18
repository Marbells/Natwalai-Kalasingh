import { Injectable } from '@nestjs/common';

@Injectable()
export class UtilityService {
  shareData(): string {
    return 'This is shared data from Utility Service';
  }
}

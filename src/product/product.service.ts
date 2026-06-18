import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  findAll(): string {
    return 'This action returns all products';
  }

  create(body: any): string {
    return `This action creates a new product with name: ${body.name}`;
  }

  update(id: string, body: any): string {
    return `This action updates a #${id} product with name: ${body.name}`;
  }

  delete(id: string): string {
    return `This action removes a #${id} product`;
  }
}

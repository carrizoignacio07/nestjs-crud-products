import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';

import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { db } from '../prisma/db.js';

@Injectable()
export class ProductsService {
  async create(createProductDto: CreateProductDto) {
    try {
      return await db.orm.public.Products.create({
        name: createProductDto.name,
        description: createProductDto.description ?? null,
        price: createProductDto.price,
        image: createProductDto.image ?? null,
      });
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product with this name already exists');
      }

      console.error('Create product error:', error);
      throw new InternalServerErrorException('Failed to create product');
    }
  }

  async findAll() {
    console.log('[ProductsService] findAll iniciado');

    try {
      console.log('[ProductsService] Ejecutando consulta');

      const products = await db.orm.public.Products.all();

      console.log('[ProductsService] Consulta finalizada');
      return products;
    } catch (error) {
      console.error('[ProductsService] Error:', error);
      throw new InternalServerErrorException('Failed to fetch products');
    }
  }

  async findOne(id: number) {
    try {
      const product = await db.orm.public.Products.where((p) =>
        p.id.eq(id),
      ).first();

      if (!product) {
        throw new NotFoundException(`Product with id ${id} not found`);
      }

      return product;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      console.error('Find product error:', error);
      throw new InternalServerErrorException('Failed to fetch product');
    }
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    try {
      const product = await db.orm.public.Products.where((p) =>
        p.id.eq(id),
      ).first();

      if (!product) {
        throw new NotFoundException(`Product with id ${id} not found`);
      }

      const updated = await db.orm.public.Products.where({
        id,
      }).update({
        name: updateProductDto.name,
        description: updateProductDto.description,
        price: updateProductDto.price,
        image: updateProductDto.image,
      });

      return updated;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product with this name already exists');
      }

      console.error('Update product error:', error);
      throw new InternalServerErrorException('Failed to update product');
    }
  }

  async remove(id: number) {
    try {
      const product = await db.orm.public.Products.where((p) =>
        p.id.eq(id),
      ).first();

      if (!product) {
        throw new NotFoundException(`Product with id ${id} not found`);
      }

      return await db.orm.public.Products.where({
        id,
      }).delete();
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      console.error('Delete product error:', error);
      throw new InternalServerErrorException('Failed to delete product');
    }
  }
}

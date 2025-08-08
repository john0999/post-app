import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CategoriesService } from '../categories/categories.service';
import { AddStockDto } from './dto/add-stock.dto';
import { RemoveStockDto } from './dto/remove-stock.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    private categoriesService: CategoriesService,
  ) {}

  findAll(): Promise<Product[]> {
    return this.productsRepository.find({ relations: ['category'] });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id }, relations: ['category'] });
    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }
    return product;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    if (createProductDto.categoryId === undefined) {
      throw new Error('categoryId is required');
    }
    const category = await this.categoriesService.findOne(createProductDto.categoryId);
    const product = this.productsRepository.create({
      ...createProductDto,
      category,
    });
    return this.productsRepository.save(product);
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    const category = updateProductDto.categoryId 
      ? await this.categoriesService.findOne(updateProductDto.categoryId)
      : undefined;
    
    await this.productsRepository.update(id, {
      ...updateProductDto,
      category,
    });
    const updatedProduct = await this.productsRepository.findOne({ where: { id } });
    if (!updatedProduct) {
      throw new Error(`Product with id ${id} not found`);
    }
    return updatedProduct;
  }

  async remove(id: number): Promise<void> {
    await this.productsRepository.delete(id);
  }

  async addStock(id: number, addStockDto: AddStockDto): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new Error(`${id} no encontrado`);
    }
    product.stock += addStockDto.quantity;
    return this.productsRepository.save(product);
  }

  async removeStock(id: number, removeStockDto: RemoveStockDto): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new Error(`${id} no encontrado`);
    }
    if (product.stock < removeStockDto.quantity) {
      throw new Error('stock no disponible');
    }
    product.stock -= removeStockDto.quantity;
    return this.productsRepository.save(product);
  }
}
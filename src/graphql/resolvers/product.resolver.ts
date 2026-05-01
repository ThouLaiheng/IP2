// import {
//   Resolver,
//   Query,
//   Mutation,
//   Args,
//   ResolveField,
//   Parent,
//   Float,
//   ID,
// } from '@nestjs/graphql';
// import { ProductService } from '../../product/product.service';
// import { CategoryService } from '../../category/category.service';
// import { Category, Product } from '../models/shop.model';

// @Resolver(() => Product)
// export class ProductResolver {
//   constructor(
//     private readonly productService: ProductService,
//     private readonly categoryService: CategoryService,
//   ) {}

//   @Query(() => [Product], { name: 'products' })
//   products() {
//     return this.productService.findAll();
//   }

//   @Query(() => Product, { name: 'product', nullable: true })
//   product(@Args('id', { type: () => ID }) id: string) {
//     // GraphQL ID comes as string; convert if needed
//     return this.productService.findOne(Number(id));
//   }

//   @Mutation(() => Product, { name: 'createProduct' })
//   createProduct(
//     @Args('name') name: string,
//     @Args('price', { type: () => Float }) price: number,
//     @Args('categoryId', { type: () => ID }) categoryId: string,
//   ) {
//     return this.productService.create({
//       name,
//       price,
//       categoryId: Number(categoryId),
//     });
//   }

//   @ResolveField(() => Category, { name: 'category', nullable: true })
//   category(@Parent() product: Product) {
//     return this.categoryService.findOne(product.categoryId);
//   }
// }


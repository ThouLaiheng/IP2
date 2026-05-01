// import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
// import { CategoryService } from '../../category/category.service';
// import { CategoryType } from '../types/category.type';

// @Resolver(() => CategoryType)
// export class CategoryResolver {
//   constructor(private readonly categoryService: CategoryService) {}

//   @Query(() => [CategoryType], { name: 'categories' })
//   categories() {
//     return this.categoryService.findAll();
//   }

//   @Mutation(() => CategoryType, { name: 'createCategory' })
//   createCategory(@Args('name') name: string) {
//     return this.categoryService.create({ name });
//   }
// }
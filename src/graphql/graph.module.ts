import { Module } from '@nestjs/common';
// import { ProductResolver } from './resolvers/product.resolver';
// import { CategoryResolver } from './resolvers/category.resolver';
import { CategoryCodeFirstResolver } from './resolvers/category.codefirst.resolver';
import { ProductCodeFirstResolver } from './resolvers/product.codefirst.resolver';

// ✅ import your existing modules/services
import { CategoryModule } from '../category/category.module';
import { ProductModule } from '../product/product.module'

@Module({
  imports: [CategoryModule, ProductModule],
  providers: [CategoryCodeFirstResolver, ProductCodeFirstResolver],
  // providers: [CategoryResolver, ProductResolver],

})
export class GraphqlModule {}
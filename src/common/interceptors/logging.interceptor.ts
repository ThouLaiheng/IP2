/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const type = context.getType<'http' | 'graphql'>();

    let method = 'GRAPHQL';
    let url = 'graphql';

    if (type === 'http') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const req = context.switchToHttp().getRequest();
      if (req) {
        const httpReq = req as { method?: string; url?: string };
        method = httpReq.method ?? method;
        url = httpReq.url ?? url;
      }
    } else if (type === 'graphql') {
      const gqlContext = GqlExecutionContext.create(context);
      const info = gqlContext.getInfo();
      const fieldName = info?.fieldName;
      url = fieldName ? `graphql:${fieldName}` : url;
    }

    const start = Date.now();
    return next.handle().pipe(
      tap(() => {
        const ms = Date.now() - start;
        console.log(`[HTTP] ${method} ${url} - ${ms}ms`);
      }),
    );
  }
}

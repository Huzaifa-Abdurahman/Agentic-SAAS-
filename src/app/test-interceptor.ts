import { HttpInterceptorFn } from '@angular/common/http';

export const testInterceptor: HttpInterceptorFn = (req, next) => {
  if (
    req.url.includes('localhost:5042/api/Std') &&
    (req.method === 'POST' || req.method === 'PUT') &&
    req.body
  ) {
    const newreq = req.clone({
      body: {
        ...req.body,
        name: (req.body as any).name?.toUpperCase(),
      },
    });
    return next(newreq);
  }
  return next(req);
};

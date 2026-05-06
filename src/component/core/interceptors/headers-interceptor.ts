import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

/** Routes that require the auth token header */
const PROTECTED_ROUTES = ['cart', 'orders', 'wishlist', 'checkout', 'allorders'];

export const headersInterceptor: HttpInterceptorFn = (req, next) => {
  const cookieService = inject(CookieService);

  const token = cookieService.get('token');
  const needsAuth = PROTECTED_ROUTES.some(route => req.url.includes(route));

  if (token && needsAuth) {
    req = req.clone({
      setHeaders: { token },
    });
    console.debug(`[Auth] Token attached → ${req.url}`);
  }

  return next(req);
};

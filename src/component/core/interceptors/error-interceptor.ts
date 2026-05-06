import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

/** Maps HTTP status codes to user-friendly messages */
function getErrorMessage(status: number, serverMsg?: string): string {
  switch (status) {
    case 0:    return 'Network error – please check your internet connection.';
    case 400:  return serverMsg ?? 'Bad request. Please check your input.';
    case 401:  return 'Session expired. Please login again.';
    case 403:  return 'Access denied. You are not authorised to perform this action.';
    case 404:  return serverMsg ?? 'The requested resource was not found.';
    case 409:  return serverMsg ?? 'Conflict – this item may already exist.';
    case 422:  return serverMsg ?? 'Unprocessable data. Please review your entries.';
    case 429:  return 'Too many requests. Please slow down and try again shortly.';
    case 500:
    case 502:
    case 503:  return 'Server error – we are working on fixing this. Please try again later.';
    default:   return serverMsg ?? `Unexpected error (${status}). Please try again.`;
  }
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((err) => {
      const status: number = err.status ?? 0;
      const serverMsg: string | undefined = err.error?.message;
      const message = getErrorMessage(status, serverMsg);

      if (status >= 500 || status === 0) {
        toastr.error(message, '⚠ Error', { timeOut: 5000, progressBar: true });
      } else if (status >= 400) {
        toastr.warning(message, '⚠ Warning', { timeOut: 4000, progressBar: true });
      }

      console.error(`[HTTP Error] ${status} – ${req.url}`, err);
      return throwError(() => err);
    })
  );
};

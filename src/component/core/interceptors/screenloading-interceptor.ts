import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BehaviorSubject } from 'rxjs';
import { finalize } from 'rxjs/operators';

/** Tracks concurrent in-flight requests to avoid hiding spinner prematurely */
const pendingRequests$ = new BehaviorSubject<number>(0);

export const screenloadingInterceptor: HttpInterceptorFn = (req, next) => {
  const spinner = inject(NgxSpinnerService);

  const current = pendingRequests$.getValue();
  pendingRequests$.next(current + 1);

  if (current === 0) {
    spinner.show();
  }

  return next(req).pipe(
    finalize(() => {
      const remaining = pendingRequests$.getValue() - 1;
      pendingRequests$.next(remaining);

      if (remaining === 0) {
        spinner.hide();
      }
    })
  );
};

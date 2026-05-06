import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { brands } from '../../core/service/brands';
import { Brandss } from '../../core/models/brands';
//import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.html',
  styleUrl: './brands.css',
})
export class Brands implements OnInit {

  brandslist: Brandss[] = [];
  private readonly brands = inject(brands);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  hasError: boolean = false;
  errorMessage: string = '';

  getdatabrand() {
    this.hasError = false;
    this.errorMessage = '';

    this.brands.getbrandsApi().subscribe({
      next: (res) => {
        console.log('Brands loaded:', res.data);
        this.brandslist = res.data;
        this.hasError = false;
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        console.error('Error loading brands:', err);
        this.hasError = true;
        this.errorMessage = err.error?.message || 'We couldn\'t load the brands at this time.';
        this.changeDetectorRef.detectChanges();
      }
    });
  }

  ngOnInit(): void {
    this.getdatabrand();
  }




}

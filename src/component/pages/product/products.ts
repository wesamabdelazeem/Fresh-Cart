import { ChangeDetectorRef, Component, inject, NgModule, OnInit } from '@angular/core';
import { AllProduct } from '../../core/service/product/all-product';
import { Card } from "../../core/shared/component/card/card";
import { Product } from '../../core/models/product';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterLink } from '@angular/router';
import { OnSalePipe } from '../../shared/pipes/on-sale-pipe';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-product',
  imports: [NgxPaginationModule, Card,SearchPipe,FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  private readonly allProduct = inject(AllProduct)
  private readonly changeDetectorRef=inject(ChangeDetectorRef)
  

  text:string=""
  products: Product[] = []
  pageSize: number = 0;
  p: number = 1;
  total: number = 0;

  // Slide: any;
  ngOnInit(): void {
    console.log('Products Component Initialized');
    this.getAllProductData()
    // this.getallCategorisedate()
  }


  // categorylist:Categories[]=[]

  
  hasError: boolean = false;
  errorMessage: string = '';

  getAllProductData(pageNumber: number = 1): void {
    console.log('Fetching product data for page:', pageNumber);
    this.hasError = false;
    this.errorMessage = '';

    this.allProduct.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        console.log('Product API Success:', res);
        this.products = res.data;
        this.hasError = false;
        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        console.error('Product API Error:', err);
        this.hasError = true;
        this.errorMessage = err.error?.message || 'Failed to load products. Please check your connection.';
        this.changeDetectorRef.detectChanges();
      }
    });
  }



}
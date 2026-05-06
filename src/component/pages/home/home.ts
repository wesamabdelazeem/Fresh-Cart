import { Component, inject, OnInit } from '@angular/core';
import { Product } from './../../core/models/product';
import { AllProduct } from '../../core/service/product/all-product';
// import { Card } from "../../core/shared/component/card/card";

import { OwlOptions } from 'ngx-owl-carousel-o';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { Categoriy } from '../../core/service/categoris/categoriy';
import { Categories } from '../../core/models/categories';
import { Router, RouterLink } from '@angular/router';
import { Card } from "../../core/shared/component/card/card";
import { PopularCatecory } from "../../core/shared/component/popular-catecory/popular-catecory";


@Component({
  selector: 'app-home',
  imports: [CarouselModule, Card, PopularCatecory, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  heroSlides = [
    { src: '/images/ms-1.avif', alt: 'Fresh Produce' },
    { src: '/images/ms-2.avif', alt: 'Healthy Snacks' },
    { src: '/images/ms-3.avif', alt: 'Dairy & Eggs' },
    { src: '/images/ms-4.avif', alt: 'Frozen Foods' },
  ];
  [x: string]: any;

  private readonly allProduct = inject(AllProduct)
  private readonly router = inject(Router)


  // Slide: any;
  ngOnInit(): void {
    this.getAllProductData()
    // this.getallCategorisedate()
  }

  hasError: boolean = false;
  errorMessage: string = '';

  products: Product[] = []
  // categorylist:Categories[]=[]

  getAllProductData(): void {
    this.hasError = false;
    this.errorMessage = '';
    
    this.allProduct.getAllProducts().subscribe({
      next: (res) => {
        console.log('Products loaded:', res.data);
        this.products = res.data;
        this.hasError = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.hasError = true;
        this.errorMessage = err.error?.message || 'Failed to load products. Please check your connection.';
      }
    });
  }



  //  customOptions: OwlOptions = {
  //  loop: true,
  // mouseDrag: true,
  // touchDrag: true,
  // pullDrag: false,
  // dots: true,
  // navSpeed: 700,
  // autoplay:true,
  // autoplayTimeout:3000,
  // autoplayHoverPause:true,
  // navText: ['<', '>'],
  // responsive: {
  //   0: {
  //     items: 1
  //   },
  //   400: {
  //     items: 2
  //   },
  //   740: {
  //     items: 4
  //   },
  //   940: {
  //     items: 6
  //   }
  // },
  // nav: false
  // }


  mainOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: true,
    navSpeed: 700,
    autoplay: true,
    autoplayTimeout: 1500,
    autoplayHoverPause: true,
    navText: ['', ''],
    items: 1,
    nav: false
  }



  // gotToDetails():void{
  //   this.router.navigate(['/details'])
  // }


}

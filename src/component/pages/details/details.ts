import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Product } from '../../core/models/product';
import { Detais } from './service/detais';
import { CartServices } from '../cart/cart-services';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-details',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  
private readonly activatedRoute=inject(ActivatedRoute)
private readonly detais=inject(Detais)
private readonly changeDetectorRef=inject(ChangeDetectorRef)



id:string | null =null

Details:Product={} as Product
ngOnInit(): void {
  this.getProductId()
  this.getproductDetailes()
}

getProductId():void{

  // this.activatedRoute.paramMap.subscribe({
  //   next:(urlParam)=>{
  //     // console.log(urlParam)
  //     this.id=urlParam.get('id')
  //   }
  // })

  this.id=this.activatedRoute.snapshot.paramMap.get('id')

}


  hasError: boolean = false;

  getproductDetailes(): void {
    this.detais.getProductDetails(this.id).subscribe({
      next: (res) => {
        console.log('Product details loaded:', res);
        this.Details = res.data;
        this.hasError = false;
        this.changeDetectorRef.detectChanges();
      },
      error: (err) => {
        console.error('Error loading product details:', err);
        this.hasError = true;
        this.changeDetectorRef.detectChanges();
      }
    });
  }

  private readonly cartServices = inject(CartServices);
  private readonly toastrService = inject(ToastrService);

  addproductItemTOCart(id: string): void {
    this.cartServices.getcartApi(id).subscribe({
      next: (res) => {
        console.log('Added to cart:', res);
        this.cartServices.countNumber.next(res.numOfCartItems);
        if (res.status === 'success') {
          this.toastrService.success(res.message, 'Fresh Cart');
        }
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.toastrService.error(err.error?.message || 'Failed to add item to cart', 'Fresh Cart');
      }
    });
  }






}

import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CartServices } from './cart-services';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Cartinterface } from './model/cartinterface';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from "@angular/router";
// import { ICart } from 'src/app/models/cart.model';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink, CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {

  private readonly cartServices = inject(CartServices)
  private readonly toastrService = inject(ToastrService)
  private readonly cdr = inject(ChangeDetectorRef);

  isLoading: boolean = false;
  hasError: boolean = false;
  errorMessage: string = '';
  cartDetails: Cartinterface = { _id: '', cartOwner: '', products: [], createdAt: new Date(), updatedAt: new Date(), __v: 0, totalCartPrice: 0 } as Cartinterface;

  ngOnInit(): void {
    this.getLoggedUserData();
  }

  getLoggedUserData(): void {
    this.isLoading = true;
    this.hasError = false;
    this.errorMessage = '';

    this.cartServices.getLoggedInUserApi().subscribe({
      next: (res) => {
        console.log('Cart data loaded:', res.data);
        this.cartDetails = res.data;
        this.hasError = false;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading cart data:', err);
        this.hasError = true;
        this.errorMessage = err.error?.message || 'Failed to load your shopping cart. Please try again later.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getItemTotal(item: any): number {
    return item.price * item.count;
  }

  removeItem(id: string): void {
    this.cartServices.removeSpecificCartItem(id).subscribe({
      next: (res) => {
        console.log('Item removed:', res.data);
        this.cartDetails = res.data;
        this.cartServices.countNumber.next(res.numOfCartItems);
        this.cdr.detectChanges();
        this.toastrService.success('Item removed from Cart Successfully', 'Fresh Cart');
      },
      error: (err) => {
        console.error('Error removing item:', err);
        this.toastrService.error('Failed to remove item', 'Fresh Cart');
      }
    });
  }

  updateCountItemData(id: string, count: number): void {
    if (count < 1) return;
    this.cartServices.updateSpecificCartItem(id, count).subscribe({
      next: (res) => {
        console.log('Item count updated:', res.data);
        this.cartDetails = res.data;
        this.cdr.detectChanges();
        this.toastrService.success('Updated Cart successfully', 'Fresh Cart');
      },
      error: (err) => {
        console.error('Error updating item count:', err);
        this.toastrService.error('Failed to update cart', 'Fresh Cart');
      }
    });
  }



}

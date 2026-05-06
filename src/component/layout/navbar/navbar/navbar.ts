import { Component, inject, OnInit, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/service/auth/auth';
import { CartServices } from '../../../pages/cart/cart-services';
import { isPlatformBrowser } from '@angular/common';
import { input } from '@angular/core';

interface NavLink { path: string; label: string; icon: string; }

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
})
export class Navbar implements OnInit {

  readonly islogin = input<boolean>(true);

  isMenuHidden = true;
  count = 0;

  navLinks: NavLink[] = [
    { path: '/home',      label: 'Home',       icon: 'fas fa-home' },
    { path: '/product',   label: 'Products',   icon: 'fas fa-box' },
    { path: '/categorise',label: 'Categories', icon: 'fas fa-th-large' },
    { path: '/brands',    label: 'Brands',     icon: 'fas fa-tag' },
  ];

  toggleMenu(): void { this.isMenuHidden = !this.isMenuHidden; }

  private readonly auth             = inject(Auth);
  private readonly cartServices     = inject(CartServices);
  private readonly id               = inject(PLATFORM_ID);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.cartCountNumber();
    if (isPlatformBrowser(this.id)) {
      this.getAllDataCart();
    }
  }

  cartCountNumber(): void {
    this.cartServices.countNumber.subscribe({
      next: (value) => {
        this.count = value;
        this.changeDetectorRef.detectChanges();
      },
    });
  }

  getAllDataCart(): void {
    this.cartServices.getLoggedInUserApi().subscribe({
      next: (res) => {
        this.cartServices.countNumber.next(res.numOfCartItems);
        this.changeDetectorRef.detectChanges();
      },
    });
  }

  logOut(): void { this.auth.logOut(); }
}

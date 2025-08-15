import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  sortedProducts: any[] = [];
  sortOrder: string = 'asc';

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.auth.getProducts().subscribe((res) => {
      this.products = res.products;
      this.sortProducts();
    });
  }

  sortProducts() {
    this.sortedProducts = [...this.products].sort((a, b) => {
      return this.sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
    });
  }

  viewMore(product: any) {
    alert(product.description);
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Product } from '../../model/product';
import { ProductService } from '../../services/product-service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    RouterLink,
  ],
  providers: [DecimalPipe],
  templateUrl: './product-component.html',
  styleUrls: ['./product-component.css']
})
export class ProductComponent implements OnInit {
  dataSource: MatTableDataSource<Product>;
  loading = false;
  // modal state
  confirmVisible = false;
  confirmTargetId: number | null = null;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  columnsDefinitions = [
    { def: 'idProduct', label: 'ID', hide: false },
    { def: 'name', label: 'Nombre', hide: false },
    { def: 'description', label: 'Descripción', hide: false },
    { def: 'price', label: 'Precio', hide: false },
    { def: 'stock', label: 'Stock', hide: false },
    { def: 'categoryName', label: 'Categoría', hide: false },
    { def: 'familyName', label: 'Familia', hide: false },
    { def: 'laboratoryName', label: 'Laboratorio', hide: false },
    { def: 'actions', label: 'Acciones', hide: false },
  ];

  getDisplayedColumns() {
    return this.columnsDefinitions.filter(cd => !cd.hide).map(cd => cd.def);
  }

  applyFilter(e: any) {
    const value = e.target.value.trim().toLowerCase();
    if (this.dataSource) this.dataSource.filter = value;
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.productService.list().subscribe({
      next: data => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.loading = false;
      },
      error: _ => {
        this.dataSource = new MatTableDataSource([]);
        this.loading = false;
      }
    });
  }

  create(): void {
    this.router.navigate(['/products/new']);
  }

  edit(id: number): void {
    this.router.navigate(['/products/edit', id]);
  }

  remove(id: number): void {
    // show modal instead
    this.confirmTargetId = id;
    this.confirmVisible = true;
  }

  confirmDelete(): void {
    if (this.confirmTargetId == null) return;
    this.productService.delete(this.confirmTargetId).subscribe({ next: () => this.load() });
    this.confirmVisible = false;
    this.confirmTargetId = null;
  }

  cancelDelete(): void {
    this.confirmVisible = false;
    this.confirmTargetId = null;
  }
}

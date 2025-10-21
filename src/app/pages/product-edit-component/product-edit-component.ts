import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { CategoryService } from '../../services/category-service';
import { FamilyService } from '../../services/family-service';
import { LaboratoryService } from '../../services/laboratory-service';
import { switchMap } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './product-edit-component.html',
  styleUrl: './product-edit-component.css',
})
export class ProductEditComponent {
  form: FormGroup;
  id: number | null = null;
  isEdit = false;
  categories: any[] = [];
  families: any[] = [];
  laboratories: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService,
    private familyService: FamilyService,
    private laboratoryService: LaboratoryService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      idProduct: new FormControl(null),
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      description: new FormControl(''),
      price: new FormControl(0, [Validators.required, Validators.min(0.01)]),
      stock: new FormControl(0, [Validators.required, Validators.min(0)]),
      categoryId: new FormControl(null, [Validators.required]),
      familyId: new FormControl(null, [Validators.required]),
      laboratoryId: new FormControl(null, [Validators.required])
    });

    this.loadRelated();

    this.form.get('categoryId')?.valueChanges.subscribe((categoryId) => {
      if (categoryId) {
        this.loadFamiliesForCategory(categoryId);
      } else {
        this.families = [];
        this.form.get('familyId')?.setValue(null);
      }
    });

    this.route.params.subscribe(params => {
      this.id = params['id'] ? +params['id'] : null;
      this.isEdit = this.id != null;

      if (this.isEdit && this.id) {
        this.productService.getById(this.id).subscribe(p => {
          this.form.patchValue({
            idProduct: p.idProduct,
            name: p.name,
            description: p.description,
            price: p.price,
            stock: p.stock,
            categoryId: (p as any).categoryId ?? null,
            familyId: (p as any).familyId ?? null,
            laboratoryId: (p as any).laboratoryId ?? null,
          });

          const catId = (p as any).categoryId;
          if (catId) {
            this.loadFamiliesForCategory(catId, (p as any).familyId);
          }
        });
      }
    });
  }

  loadRelated() {
    this.categoryService.list().subscribe(data => this.categories = data);
    this.laboratoryService.list().subscribe(data => this.laboratories = data);
  }

  private loadFamiliesForCategory(categoryId: number, preselectFamilyId?: number) {
    this.familyService.listByCategory(categoryId).subscribe({
      next: (data) => {
        this.families = data;
        if (preselectFamilyId && this.families.some(f => f.id === preselectFamilyId)) {
          this.form.get('familyId')?.setValue(preselectFamilyId);
        } else {
          this.form.get('familyId')?.setValue(null);
        }
      },
      error: (err) => {
        console.error('Error al cargar familias por categoría', err);
        this.families = [];
        this.form.get('familyId')?.setValue(null);
      }
    });
  }

  persist() {
    if (this.form.invalid) return;
    const product = this.form.value;

    if (this.isEdit && this.id) {
      this.productService.update(product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.create(product).pipe(switchMap(() => this.productService.list())).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}

import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataView } from 'primeng/dataview';
import { Dialog } from 'primeng/dialog';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { Tag } from 'primeng/tag';
import { Tooltip } from 'primeng/tooltip';
import { SelectButton } from 'primeng/selectbutton';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';
import { CreateProductPayload, Product, ProductQueryParams, ProductsService } from '../services/products.service';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RoutePageComponent,
    DataView,
    Dialog,
    ConfirmDialog,
    Button,
    InputText,
    FloatLabel,
    IconField,
    InputIcon,
    Tag,
    Tooltip,
    SelectButton,
  ],
  providers: [ConfirmationService],
  templateUrl: './inventory.page.html',
  styleUrl: './inventory.page.css',
})
export class InventoryPageComponent implements OnInit, OnDestroy {
  private readonly productsService = inject(ProductsService);
  private readonly fb = inject(FormBuilder);
  private readonly confirmationService = inject(ConfirmationService);
  private searchTimeout: ReturnType<typeof setTimeout> | null = null;
  private scrollHandler: (() => void) | null = null;

  products = signal<Product[]>([]);
  totalRecords = signal(0);
  isLoading = signal(false);
  isLoadingMore = signal(false);
  errorMessage = signal('');
  showDialog = signal(false);
  editingProduct = signal<Product | null>(null);
  searchQuery = signal('');
  selectedCategory = signal('');
  viewMode = signal<'list' | 'grid'>('list');

  page = signal(1);
  rows = signal(12);
  sortCol = signal('created_date');
  sortOrder = signal<'asc' | 'desc'>('desc');
  hasMore = signal(true);

  viewOptions = [
    { label: 'List', value: 'list', icon: 'pi pi-list' },
    { label: 'Gallery', value: 'grid', icon: 'pi pi-th-large' },
  ];

  categories = computed(() => {
    const cats = new Set(this.products().map((p) => p.category).filter(Boolean) as string[]);
    return Array.from(cats).sort();
  });

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    category: [''],
    description: [''],
  });

  ngOnInit(): void {
    this.loadProducts();
    this.setupScrollListener();
  }

  ngOnDestroy(): void {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    this.removeScrollListener();
  }

  private setupScrollListener(): void {
    this.scrollHandler = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight >= documentHeight - 200) {
        this.loadMore();
      }
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
  }

  private removeScrollListener(): void {
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.page.set(1);
    this.hasMore.set(true);

    const params: ProductQueryParams = {
      page: 1,
      limit: this.rows(),
      sort: { col: this.sortCol(), order: this.sortOrder() },
      general_search: this.searchQuery() || undefined,
      filters: {
        category: this.selectedCategory() || undefined,
      },
    };

    this.productsService.getProducts(params).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.totalRecords.set(response.total);
        this.hasMore.set(response.data.length < response.total);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load products.');
        this.isLoading.set(false);
      },
    });
  }

  loadMore(): void {
    if (this.isLoading() || this.isLoadingMore() || !this.hasMore()) return;

    this.isLoadingMore.set(true);
    const nextPage = this.page() + 1;

    const params: ProductQueryParams = {
      page: nextPage,
      limit: this.rows(),
      sort: { col: this.sortCol(), order: this.sortOrder() },
      general_search: this.searchQuery() || undefined,
      filters: {
        category: this.selectedCategory() || undefined,
      },
    };

    this.productsService.getProducts(params).subscribe({
      next: (response) => {
        this.products.update((current) => [...current, ...response.data]);
        this.totalRecords.set(response.total);
        this.page.set(nextPage);
        this.hasMore.set(response.data.length === this.rows() && this.products().length < response.total);
        this.isLoadingMore.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load more products.');
        this.isLoadingMore.set(false);
      },
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);

    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    this.searchTimeout = setTimeout(() => {
      this.loadProducts();
    }, 400);
  }

  onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.loadProducts();
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('');
    this.loadProducts();
  }

  openCreate(): void {
    this.editingProduct.set(null);
    this.productForm.reset({ name: '', price: 0, category: '', description: '' });
    this.showDialog.set(true);
  }

  openEdit(product: Product): void {
    this.editingProduct.set(product);
    this.productForm.patchValue({
      name: product.name,
      price: Number(product.price),
      category: product.category || '',
      description: product.description || '',
    });
    this.showDialog.set(true);
  }

  closeDialog(): void {
    this.showDialog.set(false);
    this.editingProduct.set(null);
    this.productForm.reset();
  }

  saveProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const payload: CreateProductPayload = {
      name: this.productForm.getRawValue().name,
      price: Number(this.productForm.getRawValue().price),
      category: this.productForm.getRawValue().category || undefined,
      description: this.productForm.getRawValue().description || undefined,
    };

    const editing = this.editingProduct();
    const action$ = editing
      ? this.productsService.updateProduct(editing.id, payload)
      : this.productsService.createProduct(payload);

    action$.subscribe({
      next: () => {
        this.closeDialog();
        this.loadProducts();
      },
      error: () => {
        this.errorMessage.set('Failed to save product.');
      },
    });
  }

  deleteProduct(product: Product): void {
    this.confirmationService.confirm({
      header: 'Delete Product',
      message: `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptButtonProps: {
        severity: 'danger',
        size: 'small',
      },
      rejectButtonProps: {
        severity: 'secondary',
        text: true,
        size: 'small',
      },
      accept: () => {
        this.productsService.deleteProduct(product.id).subscribe({
          next: () => this.loadProducts(),
          error: () => {
            this.errorMessage.set('Failed to delete product.');
          },
        });
      },
    });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

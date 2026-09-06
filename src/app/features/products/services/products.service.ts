import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

export interface Product {
  id: number;
  photo: string | null;
  created_by: number | null;
  created_date: string;
  name: string;
  price: number;
  is_deleted: boolean;
  is_active: boolean;
  category: string | null;
  description: string | null;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  sort?: { col: string; order: 'asc' | 'desc' };
  general_search?: string;
  filters?: {
    category?: string;
    is_active?: boolean | string;
  };
}

export interface ProductsResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateProductPayload {
  photo?: string;
  name: string;
  price: number;
  category?: string;
  description?: string;
  is_active?: boolean;
}

export interface UpdateProductPayload {
  photo?: string;
  name?: string;
  price?: number;
  category?: string;
  description?: string;
  is_active?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/products`;

  getProducts(params: ProductQueryParams = {}): Observable<ProductsResponse> {
    let httpParams = new HttpParams();

    if (params.page) httpParams = httpParams.set('page', String(params.page));
    if (params.limit) httpParams = httpParams.set('limit', String(params.limit));
    if (params.sort?.col) httpParams = httpParams.set('sort[col]', params.sort.col);
    if (params.sort?.order) httpParams = httpParams.set('sort[order]', params.sort.order);
    if (params.general_search) httpParams = httpParams.set('general_search', params.general_search);
    if (params.filters?.category) httpParams = httpParams.set('filters[category]', params.filters.category);
    if (params.filters?.is_active !== undefined && params.filters?.is_active !== null) {
      httpParams = httpParams.set('filters[is_active]', String(params.filters.is_active));
    }

    return this.http.get<ProductsResponse>(this.baseUrl, { params: httpParams });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  createProduct(payload: CreateProductPayload): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, payload);
  }

  updateProduct(id: number, payload: UpdateProductPayload): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${id}`, payload);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

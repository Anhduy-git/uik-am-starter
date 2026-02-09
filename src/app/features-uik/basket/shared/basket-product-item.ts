import {Product} from '../../product/shared/product';

export interface BasketProductItem {
  product: Product,
  quantity: number,
}

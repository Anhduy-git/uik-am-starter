import {Specification} from './specification';

export interface Product {
  id: string,
  name: string,
  description: string,
  brand: string,
  warranty: string,
  category: string,
  tags: string[],
  warning: string,
  offer: string,
  discount: string | null,
  price: number,
  currency: string,
  image: string,
  specifications: Specification[],
  isFavorite?: boolean,
}

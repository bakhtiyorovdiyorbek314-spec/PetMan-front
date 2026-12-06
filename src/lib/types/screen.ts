import { Member } from "./member";
import { Product } from "./product";
import { Order } from "./order";

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
  ordersPage: OrdersPageState;
}

/* HOMEPAGE */
export interface HomePageState {
  popularAccessories: Product[];
  newAccessories: Product[];
  topUsers: Member[];
}

/* PRODUCTS PAGE */
export interface ProductsPageState {
  shop: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}

/* ORDERS PAGE */
export interface OrdersPageState {
  pausedOrders: Order[];
  processOrders: Order[];
  finishOrders: Order[];
}

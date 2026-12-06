import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

//aynan Homepage ni qolga olamiz:
const selectOrdersPage = (state: AppRootState) => state.ordersPage;

// data ni retrive orqali qabul qilamiz
export const retrievePausedOrders = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.pausedOrders,
);

export const retrieveProcessOrders = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.processOrders,
);

export const retrieveFinishOrders = createSelector(
  selectOrdersPage,
  (OrdersPage) => OrdersPage.finishOrders,
);

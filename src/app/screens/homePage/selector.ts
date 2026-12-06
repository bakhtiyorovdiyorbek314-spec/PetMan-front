import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

//aynan Homepage ni qolga olamiz:
const selecthomePage = (state: AppRootState) => state.homePage;

// data ni retrive orqali qabul qilamiz
export const retrievePopularAccessories = createSelector(
  selecthomePage,
  (HomePage) => HomePage.popularAccessories,
);

export const retrieveNewAccessories = createSelector(
  selecthomePage,
  (HomePage) => HomePage.newAccessories,
);

export const retrieveTopUsers = createSelector(
  selecthomePage,
  (HomePage) => HomePage.topUsers,
);

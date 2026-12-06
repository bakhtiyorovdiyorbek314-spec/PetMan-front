import { createSlice } from "@reduxjs/toolkit";

import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { HomePageState } from "../../../lib/types/screen";

const initialState: HomePageState = {
  popularAccessories: [],
  newAccessories: [],
  topUsers: [],
}; //boshlangich qiymat

const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularAccessories: (state, action) => {
      state.popularAccessories = action.payload;
    },
    setNewAccessories: (state, action) => {
      state.newAccessories = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
  },
});

export const { setPopularAccessories, setNewAccessories, setTopUsers } =
  homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;

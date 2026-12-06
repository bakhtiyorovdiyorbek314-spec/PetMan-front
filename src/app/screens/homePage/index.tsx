import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularAccessories from "./PopularAccessories";
import NewAccessories from "./NewAccessories";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewAccessories, setPopularAccessories, setTopUsers } from "./slice";
import { Product } from "../../../lib//types/product";
import ProductService from "../../services/ProductsService";
import { ProductCollection } from "../../../lib/enums/product.enum";
import "../../../css/home.css";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";

/**REDUX & SLICE  */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularAccessories: (data: Product[]) =>
    dispatch(setPopularAccessories(data)),
  setNewAccessories: (data: Product[]) => dispatch(setNewAccessories(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

export default function HomePage() {
  const { setPopularAccessories, setNewAccessories, setTopUsers } =
    actionDispatch(useDispatch());

  // 3 Selector:Store => Data(olib foydalanamiz)

  useEffect(() => {
    // 1 Backend server data request=>Data
    const product = new ProductService();
    const member = new MemberService();
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
        productCollection: ProductCollection.ACCESSORIES,
      })
      .then((data) => {
        console.log("data passed here:", data);
        setPopularAccessories(data);
      })
      .catch((err) => console.log(err));

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "createdAt",
        // productCollection: ProductCollection.DISH,
      })
      .then((data) => setNewAccessories(data))
      .catch((err) => console.log(err));

    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
    //@ts-ignore
  }, []);

  return (
    <div className={"homepage"}>
      <Statistics />
      <PopularAccessories />
      <NewAccessories />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  );
}

import type { Dispatch } from "redux";
import type { Product } from "../reducers/productReducer";

export const fetchProducts = () => {
  return async (dispatch: Dispatch) => {
    dispatch({ type: "FETCH_PRODUCTS_REQUEST" });
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const products: Product[] = data.products.map((p: any) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        thumbnail: p.thumbnail,
      }));
      dispatch({ type: "FETCH_PRODUCTS_SUCCESS", payload: products });
    } catch (error) {
      dispatch({
        type: "FETCH_PRODUCTS_FAILURE",
        payload: (error as Error).message,
      });
    }
  };
};

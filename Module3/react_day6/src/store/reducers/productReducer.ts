export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export interface ProductState<T> {
  products: T[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState<Product> = {
  products: [],
  loading: false,
  error: null,
};

// 👇 Export hàm reducer
export function productReducer<T>(
  state = initialState,
  action: { type: string; payload?: T }
): ProductState<Product> {
  switch (action.type) {
    case "FETCH_PRODUCTS_REQUEST":
      return { ...state, loading: true, error: null };
    case "FETCH_PRODUCTS_SUCCESS":
      return {
        ...state,
        loading: false,
        products: action?.payload as Product[],
      };
    case "FETCH_PRODUCTS_FAILURE":
      return { ...state, loading: false, error: "" };
    default:
      return state;
  }
}

import type { Product } from "./productReducer";

export interface CartItem extends Product {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "CLEAR_CART" };

export function cartReducer(
  state = initialState,
  action: CartAction
): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const exist = state.items.find((i) => i.id === action.payload.id);
      if (exist) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.payload, quantity: 1 }] };
    }

    case "REMOVE_FROM_CART":
      return { items: state.items.filter((i) => i.id !== action.payload) };

    case "CLEAR_CART":
      return { items: [] };

    default:
      return state;
  }
}

import type { CounterAction } from "./counterActions";
import { DECREMENT, INCREMENT, type CounterState } from "./types";

const initialState: CounterState = { value: 0 };
export const counterReducer = (
  state: CounterState = initialState,
  action: CounterAction
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + 1 };
    case DECREMENT:
      return { value: state.value - 1 };
    default:
      return state;
  }
};

import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { decrement, increment } from "../features/counter/counterActions";
import type { RootState } from "../app/rootReducer";
const Counter: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>Count {count}</h2>
      <button onClick={() => dispatch(increment())}>Tăng</button>
      <button onClick={() => dispatch(decrement())}>Giảm</button>
    </div>
  );
};

export default Counter;

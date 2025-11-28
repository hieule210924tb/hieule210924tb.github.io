import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";

export default function Cart() {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (items.length === 0) return <p>Giỏ hàng trống.</p>;

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Giỏ hàng</h2>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.title} x {i.quantity} – ${i.price * i.quantity}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: i.id })
              }
              style={{ marginLeft: 10 }}>
              Xoá
            </button>
          </li>
        ))}
      </ul>
      <h3>Tổng tiền: ${total}</h3>
      <button onClick={() => dispatch({ type: "CLEAR_CART" })}>
        Xoá toàn bộ
      </button>
    </div>
  );
}

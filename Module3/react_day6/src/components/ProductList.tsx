import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productActions";
import type { RootState } from "../store";

export default function ProductList() {
  const { products, loading, error } = useSelector(
    (state: RootState) => state.product
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts() as any);
  }, [dispatch]);

  if (loading) return <p>Đang tải sản phẩm...</p>;
  if (error) return <p>Lỗi: {error}</p>;

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 10,
              width: 180,
            }}>
            <img src={p.thumbnail} alt={p.title} style={{ width: "100%" }} />
            <h4>{p.title}</h4>
            <p>{p.price}$</p>
            <button
              onClick={() => dispatch({ type: "ADD_TO_CART", payload: p })}>
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

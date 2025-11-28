import { useAppDispatch, useAppSelector } from "../app/hooks";
import type { RootState } from "../app/rootReducer";
import { fetchUsers } from "../features/user/userActions";

export const Users = () => {
  const dispatch = useAppDispatch();
  const { loading, users, error } = useAppSelector(
    (state: RootState) => state.user
  );
  console.log(users);
  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <button onClick={() => dispatch(fetchUsers())}>Tải dữ liệu</button>

      {loading && <p>Đang tải...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {Array.isArray(users[0]) &&
          users[0].map((u) => <li key={u.id}>{u.name}</li>)}
      </ul>
    </div>
  );
};

import type { ThunkAction } from "redux-thunk";
import {
  FETCH_USERS_FAILURE,
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
  type User,
} from "./types";
import type { Action } from "redux";
import type { RootState } from "../../app/rootReducer";

export const fetchUsers = (): ThunkAction<void, RootState, unknown, Action> => {
  return async (dispatch) => {
    dispatch({ type: FETCH_USERS_REQUEST });
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data: User[] = await res.json();
      dispatch({ type: FETCH_USERS_SUCCESS, payload: data });
    } catch {
      dispatch({ type: FETCH_USERS_FAILURE, error: "Lỗi khi tải dữ liệu" });
    }
  };
};

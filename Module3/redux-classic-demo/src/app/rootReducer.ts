import { combineReducers } from "redux";
import { counterReducer } from "../features/counter/counterReducer";
import { userReducer } from "../features/user/userReducer";

export const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer,
});
export type RootState = ReturnType<typeof rootReducer>;

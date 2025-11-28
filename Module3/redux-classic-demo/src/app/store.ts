import {
  legacy_createStore as createStore,
  applyMiddleware,
  type Action,
} from "redux";

import { rootReducer } from "./rootReducer";
import { thunk, type ThunkDispatch } from "redux-thunk";
export const store = createStore(rootReducer, applyMiddleware(thunk));
export type AppDispatch = ThunkDispatch<
  ReturnType<typeof rootReducer>,
  unknown,
  Action
>;

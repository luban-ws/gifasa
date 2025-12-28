import { combineReducers } from 'redux';
import counter from './counter';

export type RootState = {
  counter: number;
};

export default function createRootReducer() {
  return combineReducers({
    counter,
  });
}

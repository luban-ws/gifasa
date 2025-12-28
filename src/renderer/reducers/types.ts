import { Dispatch as ReduxDispatch, Store as ReduxStore } from 'redux';
import { RootState } from './index';

export interface CounterStateType {
  readonly counter: number;
}

export interface Action {
  readonly type: string;
}

export type GetState = () => RootState;

export type Dispatch = ReduxDispatch<Action>;

export type Store = ReduxStore<RootState, Action>;


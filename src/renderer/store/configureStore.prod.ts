import { createStore, applyMiddleware, Store } from 'redux';
import thunk from 'redux-thunk';
import createRootReducer, { RootState } from '../reducers';

const rootReducer = createRootReducer();
const enhancer = applyMiddleware(thunk);

function configureStore(
  initialState?: Partial<RootState>
): Store<RootState, any> {
  return createStore(rootReducer, initialState as any, enhancer);
}

export default { configureStore };

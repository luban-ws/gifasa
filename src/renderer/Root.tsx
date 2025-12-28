import { Component } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { Store } from './reducers/types';
import Routes from './Routes';

type Props = {
  store: Store;
};

export default class Root extends Component<Props> {
  render() {
    const { store } = this.props;
    console.log('Root component rendering...', { store });
    return (
      <Provider store={store}>
        <BrowserRouter>
          <Routes />
        </BrowserRouter>
      </Provider>
    );
  }
}

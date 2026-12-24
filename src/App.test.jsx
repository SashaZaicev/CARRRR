import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

import { expect, it } from 'vitest';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import store from './components/store/redux-store';

it.each(['/', '/name', '/client', '/list', '/owner'])('renders %s with the application providers', (path) => {
  const div = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}><App /></MemoryRouter>
    </Provider>, div
  );
  try {
    expect(div.querySelectorAll('a').length).toBeGreaterThanOrEqual(4);
    if (path !== '/') {
      expect(div.querySelector('.app-wrapper-content').childElementCount).toBeGreaterThan(0);
    }
  } finally {
    ReactDOM.unmountComponentAtNode(div);
  }
});

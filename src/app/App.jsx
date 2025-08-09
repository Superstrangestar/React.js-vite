import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';

import { NotificationProvider } from '@components'
import Store from '@store';
import AppRouter from '@routes';
import '@styles/App.css';

const App = () => {
  return (
    <Provider store={Store}>
      <NotificationProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </NotificationProvider>
    </Provider>
  );
};

export default App;

import { configureStore } from '@reduxjs/toolkit';
import { logger } from 'redux-logger';

import { authReducer, globalReducer } from './slices';

const Store = configureStore({
  reducer: {
    auth: authReducer,
    global: globalReducer,
  },
  middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(), logger],
});

export default Store;
export { authActions, globalActions } from './slices';

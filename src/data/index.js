import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth';
import codeReducer from './code';

export default configureStore({
  reducer: {
    auth: authReducer,
    code: codeReducer,
  },
});

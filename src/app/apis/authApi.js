import { apiService } from '@services';
import { authActions } from '@store';

export const signIn = (data) => async (dispatch) => {
  const result = await apiService.call('post', '/auth/sign-in', data);
  if (result.status) {
    dispatch(authActions.signIn(result.data));
  }
  return result.status;
};

export const signUp = (data) => async () => {
  const result = await apiService.call('post', '/auth/sign-up', data);
  return result.status;
};

export const changePassword = (data) => async () => {
  const result = await apiService.call('post', '/auth/change-password', data);
  return result.status;
};

export const signOut = () => async (dispatch) => {
  const result = await apiService.call('post', '/auth/sign-out');
  if (result.status) {
    dispatch(authActions.signOut());
  }
  return result.status;
};

export const autoSignIn = () => async (dispatch) => {
  const result = await apiService.call('post', '/auth/auto-sign-in');
  if (result.status) {
    dispatch(authActions.signIn(result.data));
  }
  return result.status;
};

export const requireTokenVerification = async (data) => {
  await apiService.call('post', '/auth/require-token-verification', data);
};
export const forgotPassword = (data) => async (dispatch) => {
  const result = await apiService.call('post', '/auth/forgot-password', data);
  if (result.status) {
    dispatch(authActions.signIn(result.data));
  }
  return result.status;
};

export const requireCodeVerification = async () => {
  await apiService.call('post', '/auth/require-code-verification');
};
export const verifyEmail = (data) => async (dispatch) => {
  const result = await apiService.call('post', '/auth/verify-email', data);
  if (result.status) {
    dispatch(authActions.signIn(result.data))
  }
  return result.status
};

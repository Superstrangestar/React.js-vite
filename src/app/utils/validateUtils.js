import { showNotification } from '@utils'

export const validate = async (schema, info) => {
  try {
    await schema.validate(info);
    return true;
  } catch (err) {
    showNotification(err.message, 'warning');
    return false;
  }
};

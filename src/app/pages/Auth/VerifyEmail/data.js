import * as yup from 'yup';

export const schema = yup.object({
  code: yup
    .string()
    .required('Verification code is required')
    .length(6, 'Code must be exactly 6 characters'),
});

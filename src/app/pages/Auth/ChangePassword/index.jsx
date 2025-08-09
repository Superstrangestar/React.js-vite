import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { authApi } from '@apis';
import { validate } from '@utils';

import { schema } from './data';

const ChangePassword = () => {
  const dispatch = useDispatch();

  const [info, setInfo] = useState({});

  const handleChangePassword = async () => {
    if (await validate(schema, info)) {
      await dispatch(authApi.changePassword(info));
    }
  };

  const handleChange = (option, value) => {
    setInfo({ ...info, [option]: value });
  };

  return (
    <>
      <input
        value={info.oldPassword || ''}
        type="password"
        onChange={(e) => {
          handleChange('oldPassword', e.target.value);
        }}
      />
      <input
        value={info.newPassword || ''}
        type="password"
        onChange={(e) => {
          handleChange('newPassword', e.target.value);
        }}
      />
      <input
        value={info.confirmPassword || ''}
        type="password"
        onChange={(e) => {
          handleChange('confirmPassword', e.target.value);
        }}
      />
      <button onClick={handleChangePassword}>Change Password</button>
    </>
  );
};

export default ChangePassword;

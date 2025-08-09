import { useState } from 'react'

import { authApi } from '@apis'
import { validate } from '@utils'

import { schema } from './data'

const RequireTokenVerification = () => {

  const [info, setInfo] = useState({})

  const handleRequireTokenVerification = async () => {
    if (await validate(schema, info)) {
      await authApi.requireTokenVerification(info)
    }
  }

  const handleChange = (option, value) => {
    setInfo({ ...info, [option]: value })
  }

  return (
    <>
      <input
        value={info.email || ''}
        onChange={(e) => {
          handleChange('email', e.target.value);
        }}
      />
      <button onClick={handleRequireTokenVerification}>Send Email</button>
    </>
  );
};

export default RequireTokenVerification;

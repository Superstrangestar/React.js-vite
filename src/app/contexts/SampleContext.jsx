import { createContext, useContext, useState } from 'react';

const SampleContext = createContext();

export const AuthProvider = ({ children }) => {
  const [sample, setSample] = useState(null);

  return (
    <SampleContext.Provider value={{ sample }}>
      {children}
    </SampleContext.Provider>
  );
};

export const useSample = () => useContext(SampleContext);

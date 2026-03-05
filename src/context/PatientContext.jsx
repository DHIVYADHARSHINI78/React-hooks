import React, { createContext, useState, useContext, useEffect } from 'react';

const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [globalSelectedPatient, setGlobalSelectedPatient] = useState(null);

  const updateSelectedPatient = (patient) => {
    setGlobalSelectedPatient(patient);
  };

  return (
    <PatientContext.Provider value={{ globalSelectedPatient, updateSelectedPatient }}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatientContext = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatientContext must be used within PatientProvider');
  }
  return context;
};
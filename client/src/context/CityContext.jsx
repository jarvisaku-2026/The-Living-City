import React, { createContext, useContext, useReducer } from 'react';

const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const initialState = {
    data: null,
    isLoading: true,
    error: null,
    retryCount: 0,
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case 'SET_DATA':
        return { ...state, data: action.payload, isLoading: false, retryCount: 0 };
      case 'SET_ERROR':
        return { ...state, error: action.payload, isLoading: false };
      case 'SET_LOADING':
        return { ...state, isLoading: action.payload };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CityContext.Provider value={{ state, dispatch }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => useContext(CityContext);

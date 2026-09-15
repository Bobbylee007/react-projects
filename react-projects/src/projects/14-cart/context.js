import React, { useState, useContext, useReducer, useEffect } from "react";
import cartItems from "./data";
import reducer from "./reducer";

// https:'//www.course-api.com/' all course api
const url = "https://www.course-api.com/react-useReducer-cart-project";
const AppContext = React.createContext();

// run useEffect anytime our cart chages or updated
const initialState = {
  loading: false,
  cart: cartItems,
  total: 0,
  amount: 0,
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };
  const remove = (id) => {
    dispatch({ type: "REMOVE", payload: id }); // you can call the extra data parse-in as anything (EX payload or anything)
  };
  const increase = (id) => {
    dispatch({ type: "INCREASE", payload: id });
  };
  const decrease = (id) => {
    dispatch({ type: "DECREASE", payload: id });
  };

  // func to fetch data
  const fetchData = async () => {
    dispatch({ type: "LOADING" });
    const response = await fetch(url);
    const cart = await response.json();
    dispatch({ type: "DISPLAY ITEMS", payload: cart });
  };
const toggleAmount = (id, type)=>{
  dispatch({type:'TOGGLE_AMOUNT',payload:{id,type}})

}
  useEffect(()=>{
    fetchData()
  },[])
  useEffect(() => {
    dispatch({ type: "GET_TOTALS" });
   
  }, [state.cart]);

  return (
    <AppContext.Provider
      value={{
        ...state,
        clearCart,
        remove,
        increase,
        decrease,
        toggleAmount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
// make sure use
export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };

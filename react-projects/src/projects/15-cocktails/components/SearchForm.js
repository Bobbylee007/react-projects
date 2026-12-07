import React from "react";
import { useGlobalContext } from "../context";

const SearchForm = () => {
  const { setSearcTerm } = useGlobalContext();
  return <div>Search Bar</div>;
};

export default SearchForm;

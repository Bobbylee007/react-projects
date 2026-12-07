import React from 'react'
import { Link } from "react-router-dom";

const Coocktail = ({image,name,id,info,glass}) => {
  return (
    <div className="cocktail">
      <div className="">
        <img src={image} alt={name} className='cocktail-img'/>
      </div>
      <div className="cocktail-footer">
        <h3>{name}</h3>
        <h4>{glass}</h4>
        <p>{info}</p>
        <Link to={`/cocktail/${id}`} className="btn btn-primary">
          details
        </Link>
      </div>
    </div>
  );
}

export default Coocktail

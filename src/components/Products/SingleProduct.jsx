import React from "react";
import { useParams } from "react-router-dom";
const SingleProduct = () => {
  const { id } = useParams();
  return (
    <div>
      <h2>SingleProduct</h2>
    </div>
  );
};

export default SingleProduct;

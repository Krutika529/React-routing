import React from "react";
import { useNavigate, useParams } from "react-router-dom";
const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate(); //Use Navigate is a hook used to go back to previous navigation.
  const handleBack = () => {
    navigate(-1); // To handle go back step by 1.
  };

  return (
    <div>
      <h2>SingleProduct - {id}</h2>
      <button onClick={handleBack}>Go Back</button>
    </div>
  );
};

export default SingleProduct;

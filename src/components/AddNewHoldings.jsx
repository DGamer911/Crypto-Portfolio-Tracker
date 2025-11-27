import React, { useState, useEffect } from "react";
import { X, save, plus } from "lucide-react";
import { holdingStyles } from "../styles/add holdings";
import { holdings } from "../data/crypto data";

const colorOpitons = [
  "#f7931a",
  "#627eea",
  "#0033ad",
  "#26a17b",
  "#f3ba2f",
  "#345d9d",
  "#8247e5",
  "#e84142",
];

function AddNewHoldings() {
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    amount: "",
    purchasePrice: "",
    currentPrice: "",
    color: colorOptions[0],
  });
  return (
    <div>
      <h2>Add New Holdings Component</h2>
      <p>
        This component will allow users to add new cryptocurrency holdings to
        their portfolio.
      </p>
    </div>
  );
}

export default AddNewHoldings;

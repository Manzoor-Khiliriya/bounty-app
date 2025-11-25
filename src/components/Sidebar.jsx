import React from "react";
import { useNavigate } from "react-router-dom";

const steps = ["Basics", "Rewards", "Backer"];

export default function Sidebar({ currentStep }) {
  const nav = useNavigate();
  return (
    <div className="w-48 bg-gray-100 p-4 flex flex-col gap-2">
      {steps.map((step, index) => (
        <button
          key={step}
          className={`text-left p-2 rounded cursor-pointer ${
            currentStep === index + 1
              ? "bg-blue-500 text-white"
              : "hover:bg-gray-200"
          }`}
          onClick={() =>
            index + 1 <= currentStep ? nav(`/step${index + 1}`) : null
          }
        >
         {index + 1}. {step}
        </button>
      ))}
    </div>
  );
}

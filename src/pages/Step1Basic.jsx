import React, { useState } from "react";
import { useBounty } from "../context/BountyContext";
import Input from "../components/Forms/Input";
import Textarea from "../components/Forms/Textarea";
import Dropdown from "../components/Forms/Dropdown";
import RadioGroup from "../components/Forms/RadioGroup";
import Button from "../components/Forms/Button";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { validateStep1 } from "../utils/validators";

export default function Step1Basic() {
  const { data, update } = useBounty();
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    update({ [field]: value });
    const errs = validateStep1({ ...data, [field]: value });
    setErrors(errs);
  };

  const handleNext = () => {
    const errs = validateStep1(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) navigate("/step2");
  };

  const isStep1Valid = Object.keys(validateStep1(data)).length === 0;

  return (
    <div className="flex min-h-screen mx-3">
      <Sidebar currentStep={1} />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Basic Details</h2>

        <Input
          label="Bounty Title"
          value={data.title}
          onChange={(e) => handleChange("title", e.target.value)}
          error={errors.title}
        />
        <Textarea
          label="Bounty Description"
          value={data.description}
          onChange={(e) => handleChange("description", e.target.value)}
          error={errors.description}
        />
        <Dropdown
          label="Bounty Type"
          options={["Content", "Design", "Development", "Marketing", "Other"]}
          value={data.type}
          onChange={(val) => handleChange("type", val)}
          error={errors.type}
        />
        <Dropdown
          label="Dominant Core"
          options={["Water", "Earth", "Social", "Energy"]}
          value={data.dominant_core}
          onChange={(val) => handleChange("dominant_core", val)}
          error={errors.dominant_core}
        />
        <RadioGroup
          label="Mode"
          options={["digital", "physical"]}
          value={data.mode}
          onChange={(val) => handleChange("mode", val)}
        />
        {data.mode === "physical" && (
          <Input
            label="Location"
            value={data.location}
            onChange={(e) => handleChange("location", e.target.value)}
            error={errors.location}
          />
        )}

        <div className="mt-6 flex justify-end">
          <Button onClick={handleNext} disabled={!isStep1Valid}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

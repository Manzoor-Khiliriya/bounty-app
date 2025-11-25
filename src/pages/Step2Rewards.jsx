import React, { useState } from "react";
import { useBounty } from "../context/BountyContext";
import Input from "../components/Forms/Input";
import Dropdown from "../components/Forms/Dropdown";
import Button from "../components/Forms/Button";
import Toggle from "../components/Forms/Toggle";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { validateStep2 } from "../utils/validators";

export default function Step2Rewards() {
  const { data, update } = useBounty();
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleNext = () => {
    const errs = validateStep2(data);
    setErrors(errs);

    if (Object.keys(errs).length === 0) navigate("/step3");
  };

  const handleBack = () => navigate("/step1");

  const handleChange = (fieldPath, value) => {
    const keys = fieldPath.split(".");
    let updatedData = { ...data };
    let current = updatedData;
    for (let i = 0; i < keys.length - 1; i++) current = current[keys[i]];
    current[keys[keys.length - 1]] = value;
    update(updatedData);

    const errs = validateStep2(updatedData);
    setErrors(errs);
  };

  const isStep2Valid = Object.keys(validateStep2(data)).length === 0;

  return (
    <div className="flex min-h-screen mx-3">
      <Sidebar currentStep={2} />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Rewards & Timeline</h2>

        <h3 className="font-semibold mb-2">Reward</h3>
        <Dropdown
          label="Currency"
          options={["USD", "EUR", "INR", "GBP"]}
          value={data.reward.currency}
          onChange={(val) => handleChange("reward.currency", val)}
        />
        <Input
          label="Amount"
          type="number"
          value={data.reward.amount}
          onChange={(e) =>
            handleChange("reward.amount", Number(e.target.value))
          }
          error={errors.amount}
        />
        <Input
          label="Number of Winners"
          type="number"
          value={data.reward.winners}
          onChange={(e) =>
            handleChange("reward.winners", Number(e.target.value))
          }
          error={errors.winners}
        />

        <h3 className="font-semibold mt-4 mb-2">Timeline</h3>
        <Input
          label="Expiration Date"
          type="date"
          value={data.timeline.expiration_date}
          onChange={(e) =>
            handleChange("timeline.expiration_date", e.target.value)
          }
          error={errors.expiration_date}
        />
        <div className="flex gap-2">
          <Input
            label="Days"
            type="number"
            value={data.timeline.estimated_completion.days}
            onChange={(e) =>
              handleChange(
                "timeline.estimated_completion.days",
                Number(e.target.value)
              )
            }
            error={errors.days}
          />
          <Input
            label="Hours"
            type="number"
            value={data.timeline.estimated_completion.hours}
            onChange={(e) =>
              handleChange(
                "timeline.estimated_completion.hours",
                Number(e.target.value)
              )
            }
            error={errors.hours}
          />
          <Input
            label="Minutes"
            type="number"
            value={data.timeline.estimated_completion.minutes}
            onChange={(e) =>
              handleChange(
                "timeline.estimated_completion.minutes",
                Number(e.target.value)
              )
            }
            error={errors.minutes}
          />
        </div>

        <Toggle
          label="Has Impact Certificate?"
          value={data.hasImpactCertificate}
          onChange={(val) => handleChange("hasImpactCertificate", val)}
        />
        {data.hasImpactCertificate && (
          <Input
            label="Impact Brief"
            value={data.impactBriefMessage}
            onChange={(e) => handleChange("impactBriefMessage", e.target.value)}
            error={errors.impactBriefMessage}
          />
        )}

        <div className="mt-6 flex justify-between">
          <Button onClick={handleBack}>Back</Button>
          <Button onClick={handleNext} disabled={!isStep2Valid}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

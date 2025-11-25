import React, { useState } from "react";
import { useBounty } from "../context/BountyContext";
import Input from "../components/Forms/Input";
import Toggle from "../components/Forms/Toggle";
import Button from "../components/Forms/Button";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { validateStep3 } from "../utils/validators";

export default function Step3Backer() {
  const { data, update } = useBounty();
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    if (field.startsWith("backer.")) {
      const key = field.split(".")[1];
      update({ backer: { ...data.backer, [key]: value } });
    } else {
      update({ [field]: value });
    }

    const errs = validateStep3({ ...data, backer: { ...data.backer, [field.split(".")[1]]: value } });
    setErrors(errs);
  };

  const handleSubmit = () => {
    const errs = validateStep3(data);
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      const finalPayload = {
        ...data,
        backer: data.has_backer
          ? {
              name: data.backer.name,
              logo: data.backer.logoUrl || (data.backer.logoFile ? data.backer.logoFile.name : ""),
              message: data.backer.message,
            }
          : null,
      };
      navigate("/confirmation", { state: { payload: finalPayload } });
    }
  };

  const isStep3Valid = () => Object.keys(validateStep3(data)).length === 0;

  return (
    <div className="flex min-h-screen mx-3">
      <Sidebar currentStep={3} />
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-4">Backer Information</h2>

        <Toggle
          label="Has Backer?"
          value={data.has_backer}
          onChange={(val) =>
            handleChange("has_backer", val)
          }
        />

        {data.has_backer && (
          <>
            <Input
              label="Backer Name"
              value={data.backer?.name}
              onChange={(e) => handleChange("backer.name", e.target.value)}
              error={errors.backerName}
            />

            {/* File Upload / URL Input */}
            <div className="mb-4">
              <label className="block font-medium mb-2">Backer Logo</label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-300 rounded cursor-pointer hover:bg-gray-200">
                  <span>{data.backer?.logoFile?.name || "Choose a file"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) handleChange("backer.logoFile", file);
                    }}
                    disabled={!!data.backer?.logoUrl}
                  />
                </label>

                {data.backer?.logoFile && (
                  <button
                    type="button"
                    onClick={() => handleChange("backer.logoFile", null)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                )}
              </div>

              <span className="block text-center my-1 text-gray-400">OR</span>

              <Input
                type="text"
                placeholder="Enter Logo URL"
                value={data.backer?.logoUrl || ""}
                onChange={(e) => handleChange("backer.logoUrl", e.target.value)}
                disabled={!!data.backer?.logoFile}
                error={errors.backerLogo}
              />

              {/* Preview */}
              {data.backer?.logoFile && (
                <img
                  src={URL.createObjectURL(data.backer.logoFile)}
                  alt="Backer Logo Preview"
                  className="mt-2 w-32 h-32 object-contain border rounded"
                />
              )}
              {data.backer?.logoUrl && (
                <img
                  src={data.backer.logoUrl}
                  alt="Backer Logo Preview"
                  className="mt-2 w-32 h-32 object-contain border rounded"
                />
              )}
            </div>

            <Input
              label="Backer Message"
              value={data.backer?.message}
              onChange={(e) => handleChange("backer.message", e.target.value)}
            />
          </>
        )}

        <div className="mt-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={data.terms_accepted}
              onChange={(e) => handleChange("terms_accepted", e.target.checked)}
            />
            Accept Terms & Conditions
          </label>
          {errors.terms_accepted && (
            <span className="text-red-500 text-sm">{errors.terms_accepted}</span>
          )}
        </div>

        <div className="mt-6 flex justify-between">
          <Button onClick={() => navigate("/step2")}>Back</Button>
          <Button onClick={handleSubmit} disabled={!isStep3Valid()}>
            Publish Bounty
          </Button>
        </div>
      </div>
    </div>
  );
}

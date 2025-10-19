import { Form,Field } from "@/types/loginForm";
import React from "react";

interface PersonalInformationProps {
  formData: Form;
  setFormData: React.Dispatch<React.SetStateAction<Form>>;
}

export default function PersonalInformation({
  formData,
  setFormData,
}: PersonalInformationProps) {
    
  const handleChange = (name: string, value: string) => {
    setFormData((prev: Form) => {
      return {
        ...prev,
        [name]: {
          ...prev[name],
          value: value,
        },
      };
    });
  };
  return (
    <div className="w-full h-full grid-cols-2 grid gap-5">
      {Object.entries(formData).map(([key, field]: [string, Field]) => {
        return (
          <div key={key} className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span>
                {field.name} {field.required ? "*" : ""}
              </span>
              <span className="text-sm text-red-700">
                {field.errorCheck ? `${field.errorMessage}` : ""}
              </span>
            </div>
            <input
              className="border-gray-400 px-1 border outline-0 focus:border-blue-400 rounded-md focus:border-2 cursor-pointer"
              placeholder={field.placeholder}
              onChange={(e) => handleChange(key, e.target.value)}
              value={field.value}
            />
          </div>
        );
      })}
    </div>
  );
}

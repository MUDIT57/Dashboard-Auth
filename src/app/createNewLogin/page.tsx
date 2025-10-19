"use client";
import React, { useEffect, useState } from "react";
import { Form, Field } from "../../types/loginForm";
import PersonalInformation from "./steps/personalInformation";
import OtherInfo from "./steps/otherInfo";
import { addUser } from "@/lib/authHelper";

const roles = ["SDE", "SRE", "SDET", "DevOps"];

export default function CreateNewLogin() {
  const [stepNumber, setStepNumber] = useState<number>(1);
  const [step, setStep] = useState<{ [key: number]: string }>({
    1: "Basic Details",
    2: "Other Information",
  });
  const defaultFormData = {
    firstName: {
      name: "First Name",
      value: "",
      required: true,
      errorCheck: false,
      placeholder: "e.g. John",
    },
    lastName: {
      name: "Last Name",
      value: "",
      required: false,
      placeholder: "e.g. Doe",
    },
    email: {
      name: "Email",
      value: "",
      required: true,
      errorCheck: false,
      placeholder: "johndoe@example.com",
    },
    contact: {
      name: "Contact",
      value: "",
      required: true,
      errorCheck: false,
      placeholder: "e.g. +91 0123456789",
    },
    password: {
      name: "Password",
      value: "",
      required: true,
      errorCheck: false,
      placeholder: "Enter secure password",
    },
    dob: {
      name: "D.O.B.",
      value: "",
      required: false,
      placeholder: "Choose from Calendar",
    },
  };
  const [formData, setFormData] = useState<Form>(() => {
    const storedFormData = localStorage.getItem("formData");
    if (storedFormData) return JSON.parse(storedFormData);
    return defaultFormData;
  });

  useEffect(() => {
    const onFormDataChange = () => {
      localStorage.setItem("formData", JSON.stringify(formData));
    };
    onFormDataChange();
  }, [formData]);

  useEffect(() => {
    const storedFormData = localStorage.getItem("formData");
    if (storedFormData) setFormData(JSON.parse(storedFormData));
  }, []);

  function handleNext() {
    var error: boolean = false;
    const updatedFormData: Form = { ...formData };
    if (stepNumber === 1) {
      Object.entries(formData).map(([key, field]: [string, Field]) => {
        const value = field.value;
        if (key === "firstName") {
          if (value.trim() === "") {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "This field is required",
            };
            error = true;
          } else if (!/^[a-z]+$/i.test(value)) {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "Not a valid name",
            };
            error = true;
          } else updatedFormData[key] = { ...field, errorCheck: false };
        }
        if (key === "email") {
          if (value.trim() === "") {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "This field is required",
            };
            error = true;
          } else if (!/^\S+@\S+.\S+$/.test(value)) {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "Not a valid email",
            };
            error = true;
          } else updatedFormData[key] = { ...field, errorCheck: false };
        }
        if (key === "contact") {
          if (value.trim() === "") {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "This field is required",
            };
            error = true;
          } else if (!/^[0-9]{10}$/.test(value)) {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "Not a valid contact number",
            };
            error = true;
          } else updatedFormData[key] = { ...field, errorCheck: false };
        }
        if (key === "password") {
          if (value.trim() === "") {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "This field is required",
            };
            error = true;
          } else if (!/^[\S]{6,}$/.test(value)) {
            updatedFormData[key] = {
              ...field,
              errorCheck: true,
              errorMessage: "Not a valid password",
            };
            error = true;
          } else updatedFormData[key] = { ...field, errorCheck: false };
        }
      });
      setFormData(updatedFormData);
      if (!error){
        setStepNumber((prev) => prev + 1);
        addUser(updatedFormData["firstName"].value,updatedFormData["password"].value);
      } 
    }
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="w-[70%] flex justify-between items-center">
        <h1 className="font-bold text-2xl text-gray-700">Steps To Follow</h1>
      </div>

      <div className="w-[50%] h-[60%] rounded-xl bg-gray-100 p-4 gap-5 flex flex-col">
        <h1 className="font-bold  text-xl text-gray-700">{step[stepNumber]}</h1>
        <div className="flex justify-center items-center">
          {step[stepNumber] === "Basic Details" && (
            <PersonalInformation
              formData={formData}
              setFormData={setFormData}
            />
          )}
          {step[stepNumber] === "Other Information" && <OtherInfo />}
        </div>
      </div>

      <div className="mt-2">
        <button
          className="bg-blue-600 text-white py-1 px-3 rounded-md"
          onClick={() => setStepNumber((prev) => Math.max(1, prev - 1))}
        >
          Previous
        </button>
        <span>{stepNumber}/2</span>
        <button
          className="bg-blue-600 text-white py-1 px-3 rounded-md"
          onClick={() => handleNext()}
        >
          Next
        </button>
      </div>
    </div>
  );
}

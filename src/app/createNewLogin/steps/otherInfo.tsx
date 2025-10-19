import { Check, ChevronDown, ChevronUp } from "lucide-react";
import React, { useState, useEffect } from "react";

export default function OtherInfo() {
  const roles = ["SDE", "SRE", "SDET", "DevOps"];
  const [isRolesDropdownOpen, setIsRolesDropdownOpen] =
    useState<boolean>(false);
  const [selectedGender, setSelectedGender] = useState<string>("Not Selected");
  const [selectedRoles, setSelectdRoles] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string>("");
  const [otherData, setOtherData] = useState({
    role: "Not Selected",
    selectedRoles: [],
    fileName: "",
  });
  const handleSubmitRoleClick = (role: string) => {
    setSelectdRoles((prev) => {
      const newRoles = prev.includes(role)
        ? prev.filter((r) => r !== role)
        : [...prev, role];
      localStorage.setItem("roles", JSON.stringify(newRoles));
      return newRoles;
    });
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFileName(e.target.files[0].name);
      localStorage.setItem("fileName", e.target.files[0].name);
    }
  };

  useEffect(() => {
    const gender = localStorage.getItem("gender");
    const roles = localStorage.getItem("roles");
    const fileName = localStorage.getItem("fileName");
    if (gender) {
      setSelectedGender(gender);
    }
    if (roles) {
      setSelectdRoles(JSON.parse(roles));
    }
    if (fileName) {
      setFileName(fileName);
    }
  }, []);

  return (
    <div className="flex justify-between items-center w-full h-full flex-col">
      <div className="flex justify-between w-full">
        <span className="relative">
          Select Gender
          <select
            onChange={(e) => {
              setSelectedGender(e.target.value);
              localStorage.setItem("gender", e.target.value);
            }}
            value={selectedGender}
            className="absolute top-5 left-0"
          >
            <option>Not Selected</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </span>
        <div className="relative">
          <div
            onClick={() => setIsRolesDropdownOpen((prev) => !prev)}
            className="flex"
          >
            Select roles you are interested in
            {isRolesDropdownOpen ? <ChevronUp /> : <ChevronDown />}
          </div>
          {isRolesDropdownOpen && (
            <div className="flex flex-col absolute top-5 w-full">
              {roles.map((role) => (
                <div
                  onClick={() => handleSubmitRoleClick(role)}
                  className=" hover:bg-blue-600 hover:text-white w-full flex justify-between px-2 items-center "
                >
                  {role}
                  {selectedRoles.find((r) => r === role) && (
                    <Check className="h-[20px] w-[20px] hover:text-white" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div>
        <input
          type="file"
          id="input"
          hidden
          onChange={(e) => handleFileChange(e)}
        />
        <label
          htmlFor="input"
          className="text-white bg-blue-800 cursor-pointer rounded-lg p-2"
        >
          Upload File
        </label>
        {fileName && <span>{fileName}</span>}
      </div>
    </div>
  );
}

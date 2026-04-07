"use client";
import { useState } from "react"; 
import { FirstStep } from "./components/FirstStep";
import { SecondStep } from "./components/SecondStep";
import { ThirdStep } from "./components/ThirdStep";
import { SuccessStep } from "./components/SuccessStep";


export default function Home() {
  const [step, setStep] = useState(2);
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    birthday: "",
    image: "",
});
  const steps = [FirstStep, SecondStep, ThirdStep, SuccessStep];

  const handleNextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

 
  const CurrentStep = steps[step];

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
  
      <CurrentStep 
        form={form} 
        setForm={setForm} 
        handleNextStep={handleNextStep} 
        handlePrevStep={handlePrevStep} 
      />
    </div>
  );
}
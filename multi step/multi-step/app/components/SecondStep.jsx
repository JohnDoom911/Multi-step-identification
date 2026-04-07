"use client";
import { useState } from "react";
import { Button } from "./Button";
import { Button2 } from "./Button2";
import { TextField } from "./TextField";
import { Logo } from "./Logo";

export const SecondStep = ({handlePrevStep, handleNextStep, form, setForm}) => {

  const isEmailValid = () => {
    if (form.email === "") return "Email cannot be empty...";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return "Please enter a valid email address.";
  };

  const isPhoneValid = () => {
    if (form.phone === "") return "Phone number cannot be empty...";
    
    if (!/^[789]\d{7}$/.test(form.phone)) return "Please enter a valid phone number.";
  };

  const isPasswordValid = () => {
    if (form.password === "") return "Password cannot be empty...";
    if (form.password.length < 8) return "Password must be at least 8 characters long.";
  };

  const isConfirmPasswordValid = () => {
    if (form.confirmPassword === "") return "Please confirm your password...";
    if (form.confirmPassword !== form.password) return "Passwords do not match.";
  };

  const isHavingError = () => {
    return (
      isEmailValid() ||
      isPhoneValid() ||
      isPasswordValid() ||
      isConfirmPasswordValid()
    );
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
      <div className="w-120 min-h-163.75 bg-white rounded-lg p-8 shadow-xl">
        <div className="space-y-2">
          <Logo />
          <h1 className="font-semibold text-2xl">Almost there! 🚀</h1>
          <p className="text-lg text-[#8E8E8E]">Tell us how to reach you.</p>

          <TextField
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            error={isEmailValid()}
            required={true}
            label="Email address"
            placeholder="example@mail.com"
          />
          
          <TextField
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
            error={isPhoneValid()}
            required={true}
            label="Phone number"
            placeholder="88******"
          />

          <TextField
            value={form.password}
            type="password"
            onChange={(e) => setForm({...form, password: e.target.value})}
            error={isPasswordValid()}
            required={true}
            label="Password"
            placeholder="Enter a strong password"
          />

          <TextField
            value={form.confirmPassword}
            type="password"
            onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
            error={isConfirmPasswordValid()}
            required={true}
            label="Confirm password"
            placeholder="Re-type your password"
          />
        </div>

        <div className="flex gap-4 my-10">
            <Button2 onClick={handlePrevStep} >Previous</Button2>
            <Button onClick={handleNextStep} disabled={isHavingError()}>Continue 2/3</Button>
        </div>
      </div>
    </div>
  );
}
"use client"
import { useState } from "react";
import { Button } from "./Button"
import { TextField } from "./TextField";
import { Logo } from "./Logo";

export const FirstStep = ({ handleNextStep, form, setForm }) => {
  
  const isFirstNameValid = () => {
    if (form.firstname === "") return "First name cannot be empty...";
    if (!/^[A-Za-z-]+$/.test(form.firstname)) return "First name cannot contain special characters or numbers.";
  };
  const isLastNameValid = () => {
   if (form.lastname === "") return "Last name cannot be empty...";
    if (!/^[A-Za-z-]+$/.test(form.lastname)) return "Last name cannot contain special characters or numbers.";
  };
   const isUsernameValid = () => {
   if (form.username === "") return "Username cannot be empty...";
    if (!/^(?=.*\d)(?=.*[a-zA-Z])[a-zA-Z0-9]+([a-zA-Z0-9](_|-| )[a-zA-Z0-9])*[a-zA-Z0-9]+$/.test(form.username)) return "Username cannot contain special characters.";
  };
  const isHavingError = () =>{
    return isFirstNameValid() || isLastNameValid() || isUsernameValid() 
  }
  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
      <div className="w-120 min-h-163.75 bg-white rounded-lg p-8 shadow-xl ">
        <div className="space-y-2">
          <Logo/>
          <h1 className="font-semibold text-2xl">Join Us! 😎</h1>
          <p className="text-lg text-[#8E8E8E]">Please provide all current information accurately.</p>

          <TextField
            value={form.firstname}
            onChange={(e) => {
              setForm({...form, firstname: e.target.value});
            }}
            error={isFirstNameValid()}
            required={true}
            label="First name"
            placeholder="John..."
          />
          <TextField
            value={form.lastname}
            onChange={(e) => {
              setForm({...form, lastname: e.target.value});
            }}
            error={isLastNameValid()}
            required={true}
            label="Last name"
            placeholder="Doe..."
          />
          <TextField
            value={form.username}
            onChange={(e) => {
              setForm({...form, username: e.target.value});
            }}
            error={isUsernameValid()}
            required={true}
            label="Username"
            placeholder="Doe1234..."
          />
        </div>
        <div className="flex gap-4 my-10">
        
        <Button onClick={handleNextStep} disabled={isHavingError() }>
        Continue 1/3 
        <img src="./chevron_right.svg" alt="" />
        </Button>
        </div>
      </div>
    </div>
  );
} 
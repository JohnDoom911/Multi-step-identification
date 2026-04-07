"use client";
import { Logo } from "./Logo";

export const SuccessStep = () => {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
      <div className="w-120 min-h-62.5 bg-white rounded-lg p-8 shadow-xl flex flex-col justify-center">
        <div className="space-y-2">
          <Logo />
          <h1 className="font-semibold text-2xl">You're All Set 🔥</h1>
          <p className="text-lg text-[#8E8E8E]">
            We have received your submission. Thank you!
          </p>
        </div>
      </div>
    </div>
  );
};
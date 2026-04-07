"use client";
import { useEffect } from "react"; 
import { Logo } from "./Logo";
import { Imagefield } from "./Imagefield";
import { TextField } from "./TextField";
import { Button } from "./Button";
import { Button2 } from "./Button2";

export const ThirdStep = ({ handlePrevStep, handleNextStep, form, setForm }) => {


  useEffect(() => {
    return () => {
      if (form.image && form.image.startsWith("blob:")) {
        URL.revokeObjectURL(form.image);
      }
    };
  }, [form.image]);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-[#f4f4f4]">
      <div className="w-120 min-h-163.75 bg-white rounded-lg p-8 shadow-xl">
        <div className="space-y-2">
          <Logo />
          <h1 className="font-semibold text-2xl">Almost there! 🚀</h1>
          <p className="text-lg text-[#8E8E8E]">Tell us how to reach you.</p>

          <TextField
            type="date"
            value={form.birthday || ""} 
            onChange={(e) => setForm({ ...form, birthday: e.target.value })}
            required={true}
            label="Date of birth"
          />
          
          <Imagefield
            value={form.image || ""}
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                const imageValue = URL.createObjectURL(e.target.files[0]);
                setForm({ ...form, image: imageValue });
              }
            }}
            onCancel={() => { setForm({ ...form, image: "" }); }}
            required={true}
            label="Profile image"
          />

          <div className="flex gap-4 my-10">
            <Button2 onClick={handlePrevStep}>Previous</Button2>
            <Button onClick={handleNextStep}>Submit 3/3</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
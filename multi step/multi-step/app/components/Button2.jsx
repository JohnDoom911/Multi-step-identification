export const Button2 = ({ children, disabled, onClick }) => {
  return (
    <div className="w-full">
        
      <button
        onClick={onClick}
        disabled={disabled}
        className="
          group
          w-full h-11 
          flex items-center justify-center gap-2
          bg-[#ffffff] hover:bg-[#535359] 
          text-dark-gray font-medium rounded-lg
          transition-all duration-200 ease-in-out
          active:scale-[0.98] 
          disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
          shadow-sm
        "
      ><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.705 7.41L14.295 6L8.29504 12L14.295 18L15.705 16.59L11.125 12L15.705 7.41Z" fill="#202124"/>
</svg>

        <span>{children}</span>
      </button>
    </div>
  );
};
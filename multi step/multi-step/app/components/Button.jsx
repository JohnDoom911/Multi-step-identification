export const Button = ({ children, disabled, onClick }) => {
  return (
    <div className="w-full">
      <button
        onClick={onClick}
        disabled={disabled}
        className="
          group
          w-full h-11 
          flex items-center justify-center gap-2
          bg-[#18181B] hover:bg-[#27272A] 
          text-white font-medium rounded-lg
          transition-all duration-200 ease-in-out
          active:scale-[0.98]
          disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
          shadow-sm
        "
      >
        <span>{children}</span>
        
        <svg 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          <path 
            d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z" 
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
};
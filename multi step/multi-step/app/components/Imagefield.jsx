export const Imagefield = (props) => {
  const { label, value, onChange, error, required = false, onCancel } = props;
  return (
    <div   
        className="space-y-2">
        <label className="font-semibold text-sm">
            {label} 
            {required && <span className="text-[#E14942]">*</span>}
        </label>
            <div 
                className="h-45 bg-[#7F7F800D] rounded-sm flex justify-center items-center flex-col gap-2 relative overflow-hidden">
            <input onChange={onChange}
                className="absolute w-full h-full opacity-0 cursor-pointer"
                accept="image/*" 
                type="file"/>
            {!value ? ( <>
                <img className="w-5 h-5"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL6rRd2GFZNyjabU_5V-5Idb9Ud8iivzPUeQ&s" />
                    
                    <span className="text-sm text-[#09090B] font-medium">Add image</span>
                    </>) : 
                (<> <img src={value} className="absolute h-full object-cover" alt="" />
                <div className="absolute top-4 right-4 cursor-pointer" onClick={onCancel}>
                <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg">
                        <rect 
                            width="24" 
                            height="24" 
                            rx="12" 
                            fill="#202124"
                        />
                    <path d="M15.5 9.205L14.795 8.5L12 11.295L9.205 8.5L8.5 9.205L11.295 12L8.5 14.795L9.205 15.5L12 12.705L14.795 15.5L15.5 14.795L12.705 12L15.5 9.205Z" 
                        fill="white"/>
                    </svg>
                    </div>
                    </>)}
            {error && <p className="text-sm text-[#E14942]">{error}</p>}
        </div>
    </div>
  )
}
 
import { useState } from 'react';

interface IOSSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
}

export default function IOSSwitch({ 
  checked = false, 
  onChange, 
  disabled = false, 
  label,
  description 
}: IOSSwitchProps) {
  const [internalChecked, setInternalChecked] = useState(checked);
  
  const handleToggle = () => {
    if (disabled) return;
    
    const newChecked = !internalChecked;
    setInternalChecked(newChecked);
    onChange?.(newChecked);
    console.log(`iOS Switch toggled to: ${newChecked}`);
  };

  return (
    <div className="flex items-center justify-between py-3 px-4">
      <div className="flex-1">
        {label && (
          <div className="font-medium text-foreground text-base">
            {label}
          </div>
        )}
        {description && (
          <div className="text-muted-foreground text-sm mt-1">
            {description}
          </div>
        )}
      </div>
      <button
        onClick={handleToggle}
        disabled={disabled}
        data-testid={`switch-${label?.toLowerCase().replace(/\s+/g, '-')}`}
        className={`
          relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full 
          border-2 border-transparent transition-colors duration-300 ease-in-out 
          focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
          ${internalChecked 
            ? 'bg-primary' 
            : 'bg-muted'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover-elevate'}
        `}
      >
        <span
          className={`
            pointer-events-none inline-block h-7 w-7 transform rounded-full 
            bg-white shadow-lg ring-0 transition-transform duration-300 ease-in-out
            ${internalChecked ? 'translate-x-6' : 'translate-x-0'}
          `}
        />
      </button>
    </div>
  );
}
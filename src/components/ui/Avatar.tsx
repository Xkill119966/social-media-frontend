import React from "react";

interface AvatarProps {
    name: string;
    size?: "sm" | "md" | "lg";
    className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name, size = "md", className = "" }) => {
    const sizeClasses = {
        sm: "w-6 h-6 text-xs",
        md: "w-8 h-8 text-sm",
        lg: "w-10 h-10 text-base"
    };

    return (
        <div className={`rounded-full overflow-hidden flex-shrink-0 ${sizeClasses[size]} ${className}`}>
            <div className="w-full h-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                {name.charAt(0).toUpperCase()}
            </div>
        </div>
    );
};
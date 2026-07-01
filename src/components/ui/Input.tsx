import { ComponentProps, forwardRef } from "react";
import { cn } from "@/lib/utils";

type InputProps = ComponentProps<"input"> & {
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ name, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full border-none">
        <input
          ref={ref}
          name={name}
          className={cn(
            "flex w-full h-full py-4 px-6 rounded-semifull border border-solid border-gray-200 text-md text-gray-500 font-medium placeholder:text-sm placeholder:text-gray-400 outline-white outline-1 transition-colors hover:border-blue-500 focus:outline focus:outline-blue-500 focus:border-gray-50",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-500 font-semibold">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

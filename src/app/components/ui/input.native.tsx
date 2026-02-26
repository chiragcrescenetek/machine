import * as React from "react";
import { TextInput } from "react-native";
import { cn } from "./utils";

const Input = React.forwardRef<
  React.ElementRef<typeof TextInput>,
  React.ComponentPropsWithoutRef<typeof TextInput>
>(({ className, placeholderTextColor, ...props }, ref) => {
  return (
    <TextInput
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground",
        "placeholder:text-muted-foreground focus:border-ring focus:border-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      placeholderTextColor={placeholderTextColor || "#888"}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };

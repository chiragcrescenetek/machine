import * as React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

const buttonVariants = cva(
  "flex-row items-center justify-center gap-2 rounded-md px-4 py-2 opacity-100 active:opacity-70",
  {
    variants: {
      variant: {
        default: "bg-primary",
        destructive: "bg-destructive",
        outline: "border border-input bg-background",
        secondary: "bg-secondary",
        ghost: "",
        link: "text-primary underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const buttonTextVariants = cva("text-sm font-medium", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      destructive: "text-destructive-foreground",
      outline: "text-foreground",
      secondary: "text-secondary-foreground",
      ghost: "text-foreground",
      link: "text-primary",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface ButtonProps
  extends React.ComponentPropsWithoutRef<typeof TouchableOpacity>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<React.ElementRef<typeof TouchableOpacity>, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    // Note: 'asChild' is not strictly supported here as in Radix UI, 
    // but we'll accept it to match the interface. In RN we usually wrapping children.
    
    // Check if children is a string to wrap in Text, otherwise render children directly
    const isString = typeof children === "string";

    return (
      <TouchableOpacity
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {isString ? (
          <Text className={cn(buttonTextVariants({ variant }))}>{children}</Text>
        ) : (
          children
        )}
      </TouchableOpacity>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

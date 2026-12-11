import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { Icon } from "./icon";

import CheckIcon from "../assets/icons/check.svg?react";

export const inputCheckboxWrapperVariants = tv({
  base: "inline-flex items-center justify-center relative group has-disabled:cursor-not-allowed not-disabled:cursor-pointer",
  variants: {
    disabled: {
      true: "pointer-events-none opacity-80",
    },
  },
  defaultVariants: {
    disabled: false,
  },
});

export const inputCheckboxVariants = tv({
  base: "appearance-none peer flex items-center justify-center transition overflow-hidden",
  variants: {
    variant: {
      default:
        "border-2 border-solid border-border-primary not-disabled:not-checked:hover:border-border-active not-disabled:checked:border-accent-brand not-disabled:checked:bg-accent-brand not-disabled:group-hover:checked:border-accent-brand-light not-disabled:group-hover:checked:bg-accent-brand-light cursor-pointer",
    },
    size: {
      sm: "size-3 rounded-sm",
      md: "size-5 rounded-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export const inputCheckboxIconVariants = tv({
  base: "absolute top-1/2 -translate-y-1/2 hidden peer-checked:block fill-white",
  variants: {
    size: {
      sm: "size-3",
      md: "size-5",
    },
  },
});

interface InputCheckboxProps
  extends
    Omit<React.ComponentProps<"input">, "size">,
    VariantProps<typeof inputCheckboxVariants> {}

export function InputCheckbox({
  variant,
  size,
  disabled,
  className,
  ...props
}: InputCheckboxProps) {
  return (
    <label className={inputCheckboxWrapperVariants({ className, disabled })}>
      <input
        type="checkbox"
        className={inputCheckboxVariants({ variant, size })}
        {...props}
      />
      <Icon svg={CheckIcon} className={inputCheckboxIconVariants({ size })} />
    </label>
  );
}

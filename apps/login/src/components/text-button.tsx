import { clsx } from "clsx";
import { ComponentProps } from "react";

const shared = "cursor-pointer text-sm font-medium underline-offset-2 transition-colors focus-visible:underline";

// A link inside a sentence or next to other text: the primary colour sets it apart without hovering.
export const textLinkClasses = clsx(shared, "text-matjerhub-primary hover:text-matjerhub-primary-hover");

// An action on a line of its own, such as "Reset Password" below the password field.
const textActionClasses = clsx(shared, "text-matjerhub-foreground hover:text-matjerhub-primary");

const disabledClasses = "disabled:cursor-not-allowed disabled:opacity-50";

type Props = ComponentProps<"button"> & {
  // Set for a button that sits next to other text, so it is coloured like a link.
  inline?: boolean;
};

export function TextButton({ className, inline = false, type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={clsx(inline ? textLinkClasses : textActionClasses, disabledClasses, className)}
      {...props}
    />
  );
}

import type { ComponentProps } from "react";
export default function Button({
  className = "",
  ...props
}: ComponentProps<"button">) {
  return <button className={`action ${className}`} {...props} />;
}

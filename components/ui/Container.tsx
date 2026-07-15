import { clsx } from "clsx";
import { ReactNode } from "react";

export default function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const hasCustomWidth = className?.includes("max-w-");
  return (
    <div
      className={clsx(
        !hasCustomWidth && "max-w-8xl",
        "mx-auto w-full px-6 sm:px-8 lg:px-12 xl:px-6",
        className
      )}
    >
      {children}
    </div>
  );
}

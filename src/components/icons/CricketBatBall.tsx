import { cn } from "@/lib/utils";
import React from "react";

export const CricketBatBallIcon = React.forwardRef<
  SVGSVGElement,
  React.SVGProps<SVGSVGElement>
>(({ className, ...props }, ref) => (
  <svg
    ref={ref}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-6 w-6", className)}
    {...props}
  >
    <path d="M14.52 14.52l-9.5-9.5" />
    <path d="M12.94 11.51a2.5 2.5 0 0 1-3.54 3.54l-5.3-5.3a2.5 2.5 0 0 1 3.54-3.54l5.3 5.3z" />
    <path d="m15.58 8.42 2.12-2.12a1.5 1.5 0 0 1 2.12 2.12L17.7 10.54" />
    <circle cx="18" cy="18" r="2" fill="currentColor" />
  </svg>
));

CricketBatBallIcon.displayName = "CricketBatBallIcon";

import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

/** Glass-style card container used across dashboards */
export default function Card({ children, className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "glass-card p-4 sm:p-5",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

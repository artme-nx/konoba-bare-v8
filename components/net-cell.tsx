import { cn } from "@/lib/utils";

type NetCellProps = {
  children: React.ReactNode;
  className?: string;
  shape?: "diamond" | "rhombus";
  tilt?: string;
};

// A single "catch" — content held inside one opening of the net.
export function NetCell({ children, className, shape = "diamond", tilt }: NetCellProps) {
  return (
    <div
      className={cn(
        "net-reveal flex items-center justify-center border-2 border-rope bg-card text-center shadow-[0_10px_30px_-14px_rgba(20,16,10,0.35)]",
        shape === "diamond" ? "net-diamond aspect-square" : "net-rhombus",
        className
      )}
      style={tilt ? { transform: `rotate(${tilt})` } : undefined}
    >
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 px-6 py-6 text-center",
          shape === "diamond" ? "max-w-[62%]" : "max-w-[78%]"
        )}
        style={tilt ? { transform: `rotate(calc(-1 * ${tilt}))` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

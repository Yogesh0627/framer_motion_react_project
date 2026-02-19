import { cn } from "../utils/cn";

const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return (
        <div className={cn("mx-auto w-full max-w-4xl", className, "bg-white dark:bg-black")}>
            {children}
        </div>
    );
};

export default Container;

import type { PropsWithChildren } from "react";
import TanstackQuery from "./tanstack-query";
import { TooltipProvider } from "@/components/ui/tooltip";

const Provider = ({ children }: PropsWithChildren) => {
  return (
    <TanstackQuery>
      <TooltipProvider>{children}</TooltipProvider>
    </TanstackQuery>
  );
};

export default Provider;

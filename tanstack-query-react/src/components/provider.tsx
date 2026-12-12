import type { PropsWithChildren } from "react";
import TanstackQuery from "./tanstack-query";
import Nuqs from "./nuqs";
import { TooltipProvider } from "@/components/ui/tooltip";

const Provider = ({ children }: PropsWithChildren) => {
  return (
    <TanstackQuery>
      <Nuqs>
        <TooltipProvider>{children}</TooltipProvider>
      </Nuqs>
    </TanstackQuery>
  );
};

export default Provider;

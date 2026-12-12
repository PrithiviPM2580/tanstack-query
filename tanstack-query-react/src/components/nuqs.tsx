import { NuqsAdapter } from "nuqs/adapters/react";
import type { PropsWithChildren } from "react";

const Nuqs = ({ children }: PropsWithChildren) => {
  return <NuqsAdapter>{children}</NuqsAdapter>;
};

export default Nuqs;

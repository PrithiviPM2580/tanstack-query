import { queryRoutes } from "@/query/routes/query-route";
import { mutationRoutes } from "@/mutation/routes/mutation-route";
import { prefetchRoutes } from "@/prefetch/routes/prefetch-route";
import { nuqsRoutes } from "@/nuqs/routes/nuqs-route";
import { BrowserRouter, useRoutes } from "react-router-dom";

const routes = [
  ...queryRoutes,
  ...mutationRoutes,
  ...prefetchRoutes,
  ...nuqsRoutes,
];

const RouteTree = () => useRoutes(routes);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <RouteTree />
    </BrowserRouter>
  );
};

export default AppRoutes;

import { queryRoutes } from "@/query/routes/query-route";
import { mutationRoutes } from "@/mutation/routes/mutation-route";
import { BrowserRouter, useRoutes } from "react-router-dom";

const routes = [...queryRoutes, ...mutationRoutes];

const RouteTree = () => useRoutes(routes);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <RouteTree />
    </BrowserRouter>
  );
};

export default AppRoutes;

import { queryRoutes } from "@/query/routes/query-route";
import { BrowserRouter, useRoutes } from "react-router-dom";

const routes = [...queryRoutes];

const RouteTree = () => useRoutes(routes);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <RouteTree />
    </BrowserRouter>
  );
};

export default AppRoutes;

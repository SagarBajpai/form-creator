// app/router/router.tsx

import { createBrowserRouter } from "react-router-dom";
import TemplatesPage from "../../pages/TemplatesPage/TemplatesPage";
import BuilderPage from "../../pages/BuilderPage/BuilderPage";
import { FillPage } from "../../pages/FillPage/FillPage";
import { ResponsesPage } from "../../pages/ResponsesPage/ResponsesPage";
import { ResponseDetailsPage } from "../../pages/ResponseDetailsPage/ResponseDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <TemplatesPage />,
  },
  {
    path: "/templates/:templateId/builder",
    element: <BuilderPage />,
  },
  {
    path: "/templates/:templateId/preview",
    element: <FillPage />,
  },
  {
    path: "/templates/:templateId/responses",
    element: <ResponsesPage />,
  },
  {
    path: "/templates/:templateId/responses/:responseId",
    element: <ResponseDetailsPage />,
  },
]);

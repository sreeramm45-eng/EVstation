import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import MainRoutes from "./routers/MainRoutes";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MainRoutes />
  </BrowserRouter>,
)

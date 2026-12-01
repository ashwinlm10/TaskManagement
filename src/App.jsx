import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Layout from "./pages/Layout";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import GuestRoutes from "./routes/GuestRoutes";

function App() {
  const myRoute = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "dashboard",
          element: (
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          ),
        },

        {
          path: "login",
          element: (
            <GuestRoutes>
              <Login />
            </GuestRoutes>
          ),
        },

        {
          path: "signup",
          element: (
            <GuestRoutes>
              <Signup />
            </GuestRoutes>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={myRoute} />;
}

export default App;

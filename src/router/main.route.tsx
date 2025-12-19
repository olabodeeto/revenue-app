import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
  Routes,
  BrowserRouter,
} from "react-router-dom";
import ErrorPage from "../layouts/error-page";
import MainLayout from "../layouts/mainLayout";
import Dashboard from "../pages/Dashboard";
import Transactions from "../pages/Transactions";
import TransactionDetails from "../pages/Transactions/transactionDetails";
import Invoices from "../pages/Invoices";
import InvoiceDetails from "../pages/Invoices/invoiceDetails";
import MDA from "../pages/Mda";
import RevenueHead from "../pages/Mda/RevenueHead";
import Settings from "../pages/Settings";
import Login from "../pages/Login";
import ClientDashboard from "../pages/Client/Dashboard";
import ClientLayout from "../layouts/clientLayout";
import PaymentInformation from "../pages/Client/PaymentInformation";
import Reciept from "../pages/Client/PaymentInformation/reciept";
import UserCreate from "../pages/Settings/userCreate";
import RoleCreate from "../pages/Settings/roleCreate";
import RoleUsers from "../pages/Settings/roleUsers";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <div>Hello world!</div>,
//     errorElement: <ErrorPage />,
//     children: [
//       {
//         path: "home",
//         element: <>I am home</>,
//       },
//     ],
//   },
// ]);
const Router = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" errorElement={<ErrorPage />} element={<Login />} />
      <Route path="/" errorElement={<ErrorPage />}>
        <Route errorElement={<ErrorPage />} element={<ClientLayout />}>
          <Route index element={<ClientDashboard />} />
          <Route path="payment/:id" element={<PaymentInformation />} />
          <Route path="reciept/:id" element={<Reciept />} />
        </Route>
      </Route>
      <Route
        path="/staff"
        element={<MainLayout />}
        // loader={rootLoader}
        // action={rootAction}
        errorElement={<ErrorPage />}
      >
        <Route errorElement={<ErrorPage />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="transactions/:id" element={<TransactionDetails />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="invoices/:id" element={<InvoiceDetails />} />
          <Route path="mdas" element={<MDA />} />
          <Route path="settings" element={<Settings />} />
          <Route path="settings/user-create" element={<UserCreate />} />
          <Route path="settings/role-create" element={<RoleCreate />} />
          <Route path="settings/role-create/:id" element={<RoleCreate />} />
          <Route path="settings/role-users/:id" element={<RoleUsers />} />
          <Route path="settings/:id" element={<Settings />} />
          <Route path="mdas/revenue_head/:id" element={<RevenueHead />} />
          {/* <Route
            path="contacts/:contactId"
            element={<Contact />}
            loader={contactLoader}
            action={contactAction}
          /> */}
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);

// const Router = () => <RouterProvider router={router} />;
export default Router;

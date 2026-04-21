import { createBrowserRouter } from "react-router";
import { SystemOverview } from "./components/sections/SystemOverview";
import { UserRoleFlows } from "./components/sections/UserRoleFlows";
import { MarketingWebsite } from "./components/sections/MarketingWebsite";
import { ClientPortal } from "./components/sections/ClientPortal";
import { AdminPanel } from "./components/sections/AdminPanel";
import { VendorPanel } from "./components/sections/VendorPanel";
import { RoleBasedSystem } from "./components/sections/RoleBasedSystem";
import { EndToEndFlow } from "./components/sections/EndToEndFlow";
import { HomePage } from "./components/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/system-overview",
    Component: SystemOverview,
  },
  {
    path: "/user-flows",
    Component: UserRoleFlows,
  },
  {
    path: "/marketing",
    Component: MarketingWebsite,
  },
  {
    path: "/client-portal",
    Component: ClientPortal,
  },
  {
    path: "/admin-panel",
    Component: AdminPanel,
  },
  {
    path: "/vendor-panel",
    Component: VendorPanel,
  },
  {
    path: "/role-system",
    Component: RoleBasedSystem,
  },
  {
    path: "/end-to-end",
    Component: EndToEndFlow,
  },
]);

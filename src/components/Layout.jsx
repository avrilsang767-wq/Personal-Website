import { Outlet } from "react-router-dom";
import Header from "./Header";

function Layout() {
  return (
    <div className="min-h-screen bg-pearl font-body text-ink antialiased">
      <Header />
      <Outlet />
    </div>
  );
}

export default Layout;

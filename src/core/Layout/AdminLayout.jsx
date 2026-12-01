
import React, { useState } from "react";
import AdminNavbar from "../component/AdminNavbar";
import AdminSidebar from "../component/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
 <div className="h-screen overflow-hidden bg-gray-100 lg:flex">

  {/* Sidebar */}
  <AdminSidebar
    isOpen={sidebarOpen}
    onClose={() => setSidebarOpen(false)}
  />

  {/* Main Content */}
  <div className="flex min-w-0 flex-1 flex-col h-screen">

    {/* Fixed Navbar */}
    <div className="shrink-0">
      <AdminNavbar
        onMenuClick={() => setSidebarOpen(true)}
      />
    </div>

    {/* Only Main Content Scrolls */}
    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
      <Outlet />
    </main>

  </div>
</div>
  );
};

export default AdminLayout;


import { useState } from "react";

export default function AdminNavbar({ onMenuClick }) {
  const [search, setSearch] = useState("");

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl text-gray-700"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>

        <h2 className="text-lg font-semibold text-gray-800">
          Admin Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="hidden sm:block w-48 lg:w-64 px-4 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          className="relative text-xl"
          aria-label="Notifications"
        >
          🔔
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
            A
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-800">
              Admin User
            </p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

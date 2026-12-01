
const menuItems = [
  { name: "Dashboard", icon: "▦", href: "/admin" },
  { name: "All Posts", icon: "▤", href: "/admin/posts" },
  { name: "Create Post", icon: "✚", href: "/admin/create-post" },
  { name: "Categories", icon: "▣", href: "/admin/categories" },
  { name: "Comments", icon: "☏", href: "/admin/comments" },
  { name: "Users", icon: "♙", href: "/admin/users" },
  { name: "Settings", icon: "⚙", href: "/admin/settings" },
];

export default function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-64
          bg-gray-900 text-white flex flex-col
          transition-transform duration-300
          lg:translate-x-0 lg:static lg:z-auto
          ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
          <a href="/admin" className="text-2xl font-bold">
            Blog<span className="text-blue-400">Admin</span>
          </a>

          <button
            onClick={onClose}
            className="lg:hidden text-xl text-gray-400"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <p className="text-xs uppercase tracking-wider text-gray-500 px-3 mb-4">
            Main Menu
          </p>

          {menuItems.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
            >
              <span className="text-lg w-6">{item.icon}</span>
              <span className="text-sm font-medium">
                {item.name}
              </span>
            </a>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-4 border-t border-gray-800">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800"
          >
            <span>↗</span>
            <span className="text-sm">View Website</span>
          </a>

          <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-gray-800 rounded-lg">
            <span>⇥</span>
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

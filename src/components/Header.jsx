import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navigation } from "../data/site";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-mist bg-porcelain/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group inline-flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/15 bg-navy text-sm font-semibold text-white shadow-sm transition group-hover:border-gold">
            N
          </span>
          <span className="font-display text-xl font-bold text-navy">Miss Ning</span>
        </Link>

        <div className="hidden items-center gap-1 2xl:flex">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-navy text-white"
                      : "text-graphite/75 hover:bg-mist hover:text-navy"
                  }`
                }
              >
                <Icon size={15} />
                {item.label}
              </NavLink>
            );
          })}
        </div>

        <Link
          to="/contact"
          className="hidden items-center bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy 2xl:inline-flex"
        >
          联系方式
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "关闭导航" : "打开导航"}
          onClick={() => setIsOpen((current) => !current)}
          className="inline-flex h-10 w-10 items-center justify-center border border-mist bg-white text-ink shadow-sm 2xl:hidden"
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-mist bg-porcelain px-5 py-4 shadow-soft 2xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-navy text-white"
                        : "text-graphite hover:bg-mist hover:text-navy"
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;

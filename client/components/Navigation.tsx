import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { label: "Главная", path: "/" },
    { label: "Проекты", path: "/projects" },
    { label: "Кейсы", path: "/cases" },
    { label: "Мероприятия", path: "/events" },
    { label: "ОПД", path: "/opd" },
    { label: "Админика", path: "/admin" },
    { label: "Хостинг", path: "/hosting" },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="border-b border-border bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-bold text-2xl text-primary mr-8 whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          AIS
        </Link>

        {/* Navigation tabs */}
        <nav className="flex gap-0 flex-1 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap",
                isActive(item.path)
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User profile */}
        <button className="ml-4 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-600 text-primary-foreground flex items-center justify-center font-bold text-sm hover:shadow-lg transition-shadow whitespace-nowrap flex-shrink-0">
          РХ
        </button>
      </div>
    </header>
  );
};

export default Navigation;

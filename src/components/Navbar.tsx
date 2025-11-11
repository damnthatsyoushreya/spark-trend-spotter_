import { Link, useLocation, useNavigate } from "react-router-dom";
import { TrendingUp, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "./ui/button";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut, loading } = useAuth();

  const handleAuthAction = async () => {
    if (user) {
      await signOut();
      navigate("/");
    } else {
      navigate("/auth");
    }
  };

  const links = [
    { name: "Dashboard", path: "/" },
    ...(user ? [{ name: "My Analytics", path: "/my-dashboard" }] : []),
    { name: "Compare", path: "/compare" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-card border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl gradient-primary group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">TrendSense</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-all",
                  location.pathname === link.path
                    ? "gradient-primary text-white shadow-lg"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
            {!loading && (
              <Button
                onClick={handleAuthAction}
                variant="outline"
                className="ml-2 rounded-xl"
                size="sm"
              >
                {user ? (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </>
                ) : (
                  <>
                    <User className="w-4 h-4 mr-2" />
                    Sign In
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  location.pathname === link.path
                    ? "gradient-primary text-white"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {link.name}
              </Link>
            ))}
            {!loading && (
              <Button
                onClick={handleAuthAction}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                {user ? <LogOut className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

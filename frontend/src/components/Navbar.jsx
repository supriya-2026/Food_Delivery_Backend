import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Button } from "./ui/button";

export const Navbar = () => {
    const { user, role, logout } = useAuth();
    const { totalCount } = useCart();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/");
    };

    const navLinkClass = ({ isActive }) =>
        `text-sm transition-colors ${
            isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
        }`;

    return (
        <header className="sticky top-0 z-20 border-b border-border bg-card">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
                <Link
                    to="/"
                    className="font-serif text-xl tracking-tight text-foreground"
                    onClick={() => setMenuOpen(false)}
                >
                    Table &amp; Tiffin
                </Link>

                <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md border border-input p-2 text-foreground md:hidden"
                    aria-label="Toggle navigation"
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>

                <nav className="hidden items-center gap-6 md:flex">
                    <NavLink to="/" end className={navLinkClass}>
                        Menu
                    </NavLink>

                    {role === "customer" && (
                        <NavLink to="/orders" className={navLinkClass}>
                            My Orders {totalCount > 0 ? `(${totalCount})` : ""}
                        </NavLink>
                    )}

                    {role === "admin" && (
                        <NavLink to="/admin" className={navLinkClass}>
                            Admin Workspace
                        </NavLink>
                    )}

                    {!user ? (
                        <div className="flex items-center gap-3">
                            <Link to="/login">
                                <Button variant="secondary" size="sm">
                                    Customer Sign In
                                </Button>
                            </Link>
                            <Link
                                to="/admin/login"
                                className="text-xs text-muted-foreground hover:text-foreground"
                            >
                                Admin
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground">{user.name}</span>
                            <Button variant="secondary" size="sm" onClick={handleLogout}>
                                Sign Out
                            </Button>
                        </div>
                    )}
                </nav>
            </div>

            {menuOpen && (
                <div className="flex flex-col gap-3 border-t border-border bg-card px-5 py-4 md:hidden">
                    <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
                        Menu
                    </NavLink>

                    {role === "customer" && (
                        <NavLink to="/orders" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                            My Orders {totalCount > 0 ? `(${totalCount})` : ""}
                        </NavLink>
                    )}

                    {role === "admin" && (
                        <NavLink to="/admin" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                            Admin Workspace
                        </NavLink>
                    )}

                    <div className="flex items-center justify-between border-t border-border pt-3">
                        {!user ? (
                            <>
                                <Link to="/login" onClick={() => setMenuOpen(false)}>
                                    <Button variant="secondary" size="sm">
                                        Customer Sign In
                                    </Button>
                                </Link>
                                <Link
                                    to="/admin/login"
                                    className="text-xs text-muted-foreground"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Admin
                                </Link>
                            </>
                        ) : (
                            <>
                                <span className="text-sm text-muted-foreground">{user.name}</span>
                                <Button variant="secondary" size="sm" onClick={handleLogout}>
                                    Sign Out
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

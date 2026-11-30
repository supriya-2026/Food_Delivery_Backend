import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="border-t border-border bg-card">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2.5 lg:col-span-2">
                    <Link to="/" className="font-serif text-xl text-foreground">
                        SpeedyEats
                    </Link>
                    <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                        Freshly prepared meals from local kitchens, delivered warm to your doorstep with transparent order tracking.
                    </p>
                </div>

                <div className="space-y-2.5">
                    <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Explore
                    </h3>
                    <ul className="space-y-2 text-sm text-foreground">
                        <li>
                            <Link to="/" className="hover:text-primary">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/menu" className="hover:text-primary">
                                Full Menu
                            </Link>
                        </li>
                        <li>
                            <Link to="/orders" className="hover:text-primary">
                                My Orders
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="space-y-2.5">
                    <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Account
                    </h3>
                    <ul className="space-y-2 text-sm text-foreground">
                        <li>
                            <Link to="/login" className="hover:text-primary">
                                Customer Sign In
                            </Link>
                        </li>
                        <li>
                            <Link to="/admin/login" className="hover:text-primary">
                                Admin Portal
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-border">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-4 text-xs text-muted-foreground sm:flex-row">
                    <span>© {new Date().getFullYear()} SpeedyEats. All rights reserved.</span>
                    <span>Freshness &amp; quality, delivered daily.</span>
                </div>
            </div>
        </footer>
    );
};

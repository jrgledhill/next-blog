import { navItems } from "@/lib/constants";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import MobileNavigtaion from "./MobileNavigation";

export default function Navigation() {
  return (
    <nav
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b
    border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0">
            <h1 className="text-xl font-serif font-bold text-foreground">
              Resonance
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foregroundtransition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}

            <ThemeToggle />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-4">
            <MobileNavigtaion />
          </div>
        </div>
      </div>
    </nav>
  );
}

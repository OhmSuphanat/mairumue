import { navLinks } from "@/constants/navbar";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-off-white z-50">
      <div className="flex justify-between items-center p-4">
        <div>
          <h1 className="text-xl font-bold">My Website</h1>
        </div>
        <div className="flex items-center gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`${link.href == '/login' ? "login-nav-link" : "text-brownish"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

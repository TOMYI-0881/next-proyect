import Link from "next/link";
import { ActiveLink } from "@/components/active-link/ActiveLink";

const navItems = [
  { path: "/about", text: "About" },
  { path: "/pricing", text: "Pricing" },
  { path: "/contact", text: "Contact" },
];

export const Navbar = () => {
  // const pathname = usePathname();
  return (
    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">
      <Link href={"/"} className="flex items-center">
        <span>Home</span>
      </Link>

      <div className="flex flex-1"></div>

      {navItems.map((navItem) => (
        // <Link
        //   className={cn("cnmr-4 text-amber-400 ")}
        //   key={navItem.path}
        //   href={navItem.path}
        // >
        //   {navItem.text}
        // </Link>
        <ActiveLink key={navItem.path} {...navItem} />
      ))}
    </nav>
  );
};

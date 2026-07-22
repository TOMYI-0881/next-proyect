"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface Props {
  path: string;
  text: string;
}

export const ActiveLink = ({ path, text }: Props) => {
  const pathname = usePathname();
  return (
    <Link
      className={cn(
        "px-4 py-2 rounded-md",
        pathname === path && "bg-amber-700 text-primary-foreground",
      )}
      href={path}
    >
      {text}
    </Link>
  );
};

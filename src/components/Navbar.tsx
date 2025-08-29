"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 font-mono">
        <Link href="/" className="text-xl font-medium tracking-tight">
          Stefan
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
          <li><Link href="/projects" className="hover:text-primary transition-colors">Projects</Link></li>
          <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
          <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
        </ul>
        <div className="flex items-center gap-4">
          <Button asChild size="sm">
            <Link href="/book">Book a Call</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}

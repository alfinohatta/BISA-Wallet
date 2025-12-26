import { Wallet, Twitter, Instagram, Linkedin, Facebook } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const socialLinks = [
  { icon: <Twitter />, href: "#", name: "Twitter" },
  { icon: <Instagram />, href: "#", name: "Instagram" },
  { icon: <Linkedin />, href: "#", name: "LinkedIn" },
  { icon: <Facebook />, href: "#", name: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="w-full section-gradient border-t border-border/20">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row">
        <div className="flex items-center gap-2">
            <Wallet className="h-7 w-7 text-primary" />
            <span className="font-headline text-xl font-bold">BISA Wallet</span>
        </div>
        <div className="flex items-center gap-4">
          {socialLinks.map((social) => (
            <Button key={social.name} variant="ghost" size="icon" asChild>
              <a href={social.href} aria-label={social.name} className="text-muted-foreground hover:text-primary transition-colors">
                {social.icon}
              </a>
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} BISA Wallet. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

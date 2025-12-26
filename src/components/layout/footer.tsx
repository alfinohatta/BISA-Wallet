import { BotMessageSquare } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <Link href="#home" className="flex items-center gap-2">
            <BotMessageSquare className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-bold">BISA Wallet</span>
        </Link>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} BISA Wallet. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold text-white mb-2">VelHade</h3>
            <p className="text-muted-foreground text-sm">
              Innovating the future, one step at a time.
            </p>
          </div>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} VelHade. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

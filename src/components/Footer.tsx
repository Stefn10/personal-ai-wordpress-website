import Link from "next/link";
import { Mail, Calendar } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">Stefan</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Transforming businesses with cutting-edge technology solutions. 
              From website creation to AI automation, I help companies scale 
              efficiently and profitably.
            </p>
            <div className="flex items-center gap-4">
              <Link 
                href="mailto:hello@stefan.com" 
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@stefan.com
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary transition-colors">Website Creation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">AI Chatbots</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Automation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Lead Generation</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">CRM Setup</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/book" className="hover:text-primary transition-colors">Book a Call</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/40 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Stefan. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link 
              href="/book" 
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, CheckCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="mb-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            Let&apos;s discuss how we can automate your processes, boost your leads, 
            and scale your business with cutting-edge technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold">Free Consultation</h3>
            <p className="text-sm opacity-80">30-minute strategy session to discuss your needs</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold">Quick Start</h3>
            <p className="text-sm opacity-80">Get started within days, not months</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold">Proven Results</h3>
            <p className="text-sm opacity-80">Track record of successful implementations</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
            <Link href="/book" className="flex items-center gap-2">
              Book Your Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 border-white/20 text-white hover:bg-white/10">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>

        <p className="text-sm opacity-70 mt-6">
          No commitment required • 100% confidential • Results guaranteed
        </p>
      </div>
    </section>
  );
}

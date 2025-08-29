import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, CheckCircle, ArrowRight, Mail } from "lucide-react";

export default function BookPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Book a Call</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Let&apos;s Transform Your Business
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Schedule a free 30-minute consultation to discuss your business needs 
              and explore how we can help you scale with technology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="border-0 bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    What to Expect
                  </CardTitle>
                  <CardDescription>
                    Your consultation will cover everything you need to know
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Business Analysis</h3>
                      <p className="text-sm text-muted-foreground">
                                                 We&apos;ll discuss your current challenges, goals, and opportunities for improvement.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Solution Overview</h3>
                      <p className="text-sm text-muted-foreground">
                                                 I&apos;ll present relevant solutions and explain how they can benefit your business.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-sm font-semibold text-primary">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Next Steps</h3>
                      <p className="text-sm text-muted-foreground">
                                                 We&apos;ll outline a clear action plan and timeline for implementation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  No sales pitch - just valuable insights
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Free consultation with no obligation
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Receive a custom proposal after the call
                </div>
              </div>
            </div>

            <div>
              <Card className="border-0 bg-background/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Schedule Your Consultation</CardTitle>
                                     <CardDescription>
                     Fill out the form below and I&apos;ll get back to you within 24 hours
                   </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">First Name *</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Last Name *</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Company</label>
                      <input 
                        type="text" 
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">What services are you interested in? *</label>
                      <select 
                        required
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      >
                        <option value="">Select a service</option>
                        <option value="website">Website Creation</option>
                        <option value="chatbot">AI Chatbots</option>
                        <option value="automation">Automation Workflows</option>
                        <option value="leads">Lead Generation</option>
                        <option value="outreach">Automated Outreach</option>
                        <option value="crm">CRM Setup</option>
                        <option value="multiple">Multiple Services</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Tell me about your project *</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Describe your business, current challenges, and what you're looking to achieve..."
                        className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                      />
                    </div>
                    
                    <Button type="submit" size="lg" className="w-full">
                      Schedule Consultation
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  hello@stefan.com
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Response within 24h
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

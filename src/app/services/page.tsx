import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Bot, 
  Workflow, 
  Users, 
  MessageSquare, 
  Database,
  ArrowRight,
  CheckCircle,
  Clock,
  Zap
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Globe,
    title: "Website Creation",
    description: "Professional, responsive websites that convert visitors into customers. Built with modern technologies and optimized for performance.",
    features: [
      "Custom Design & Development",
      "Mobile-First Responsive Design", 
      "SEO Optimization",
      "Fast Loading & Performance",
      "Content Management System",
      "Analytics & Tracking Setup",
      "Security & SSL Implementation",
      "Ongoing Maintenance"
    ],
    process: ["Discovery & Planning", "Design & Development", "Testing & Optimization", "Launch & Training"],
    badge: "Most Popular"
  },
  {
    icon: Bot,
    title: "Custom AI Chatbots",
    description: "Intelligent chatbots that handle customer inquiries 24/7, qualify leads, and provide instant support to your customers.",
    features: [
      "24/7 Customer Support",
      "Lead Qualification & Scoring",
      "Multi-language Support",
      "Integration with CRM Systems",
      "Custom Training on Your Data",
      "Analytics & Performance Tracking",
      "Seamless Handoff to Humans",
      "Continuous Learning & Improvement"
    ],
    process: ["Requirements Analysis", "Bot Training & Development", "Integration & Testing", "Deployment & Monitoring"],
    badge: "AI-Powered"
  },
  {
    icon: Workflow,
    title: "Automation Workflows",
    description: "Streamline your business processes with custom automation that saves time and reduces manual errors.",
    features: [
      "Process Analysis & Mapping",
      "Custom Workflow Design",
      "Integration with Existing Tools",
      "Error Handling & Notifications",
      "Performance Monitoring",
      "Scalable Architecture",
      "Documentation & Training",
      "Ongoing Optimization"
    ],
    process: ["Process Audit", "Workflow Design", "Development & Testing", "Deployment & Training"],
    badge: "Efficiency"
  },
  {
    icon: Users,
    title: "Lead Generation",
    description: "Data-driven lead generation strategies that identify and attract your ideal customers through multiple channels.",
    features: [
      "Target Audience Research",
      "Multi-Channel Strategy",
      "Content Marketing",
      "Social Media Campaigns",
      "Email Marketing Automation",
      "Lead Scoring & Qualification",
      "Analytics & ROI Tracking",
      "Continuous Optimization"
    ],
    process: ["Market Research", "Strategy Development", "Campaign Execution", "Analysis & Optimization"],
    badge: "Growth"
  },
  {
    icon: MessageSquare,
    title: "Automated Outreach",
    description: "Personalized, automated outreach campaigns that nurture prospects and convert them into paying customers.",
    features: [
      "Personalized Messaging",
      "Multi-Touch Campaigns",
      "A/B Testing & Optimization",
      "CRM Integration",
      "Response Tracking",
      "Follow-up Automation",
      "Performance Analytics",
      "ROI Measurement"
    ],
    process: ["Audience Segmentation", "Campaign Design", "Execution & Monitoring", "Analysis & Refinement"],
    badge: "Conversion"
  },
  {
    icon: Database,
    title: "CRM Setup",
    description: "Complete CRM implementation and optimization to manage customer relationships and boost sales performance.",
    features: [
      "CRM Selection & Setup",
      "Data Migration & Cleanup",
      "Custom Field Configuration",
      "Workflow Automation",
      "Integration with Tools",
      "User Training & Onboarding",
      "Reporting & Analytics",
      "Ongoing Support"
    ],
    process: ["Requirements Gathering", "System Setup", "Data Migration", "Training & Launch"],
    badge: "Organization"
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Services</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Complete Business Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From initial concept to full implementation, I provide end-to-end solutions 
              that transform how your business operates and scales.
            </p>
          </div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="outline">{service.badge}</Badge>
                    )}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {service.features.slice(0, 4).map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        Our Process
                      </h3>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {service.process.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Button asChild size="lg">
                    <Link href="/book" className="flex items-center gap-2">
                      Get Started
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Card className="border-0 bg-background/50 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-primary" />
                        Key Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {service.features.slice(4).map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
                         Let&apos;s discuss your specific needs and create a custom solution that drives results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/book" className="flex items-center gap-2">
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

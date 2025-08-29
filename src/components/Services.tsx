import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Bot, 
  Workflow, 
  Users, 
  MessageSquare, 
  Database,
  Shield,
  Clock,
  TrendingUp
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Creation",
    description: "Professional, responsive websites that convert visitors into customers. Built with modern technologies and optimized for performance.",
    features: ["Custom Design", "Mobile-First", "SEO Optimized", "Fast Loading"],
    badge: "Most Popular"
  },
  {
    icon: Bot,
    title: "Custom AI Chatbots",
    description: "Intelligent chatbots that handle customer inquiries 24/7, qualify leads, and provide instant support to your customers.",
    features: ["24/7 Availability", "Lead Qualification", "Multi-language", "Integration Ready"],
    badge: "AI-Powered"
  },
  {
    icon: Workflow,
    title: "Automation Workflows",
    description: "Streamline your business processes with custom automation that saves time and reduces manual errors.",
    features: ["Process Automation", "Error Reduction", "Time Savings", "Scalable"],
    badge: "Efficiency"
  },
  {
    icon: Users,
    title: "Lead Generation",
    description: "Data-driven lead generation strategies that identify and attract your ideal customers through multiple channels.",
    features: ["Targeted Outreach", "Multi-Channel", "Analytics", "Qualified Leads"],
    badge: "Growth"
  },
  {
    icon: MessageSquare,
    title: "Automated Outreach",
    description: "Personalized, automated outreach campaigns that nurture prospects and convert them into paying customers.",
    features: ["Personalization", "Multi-Touch", "A/B Testing", "ROI Tracking"],
    badge: "Conversion"
  },
  {
    icon: Database,
    title: "CRM Setup",
    description: "Complete CRM implementation and optimization to manage customer relationships and boost sales performance.",
    features: ["System Integration", "Data Migration", "Training", "Ongoing Support"],
    badge: "Organization"
  }
];

export default function Services() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Services</Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Comprehensive Business Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From website creation to AI automation, I provide end-to-end solutions 
            that transform how your business operates and grows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  {service.badge && (
                    <Badge variant="outline" className="text-xs">
                      {service.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground">Quick turnaround times without compromising quality</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Reliable Support</h3>
                <p className="text-muted-foreground">Ongoing maintenance and support for all solutions</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
                <p className="text-muted-foreground">Track record of successful implementations and ROI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

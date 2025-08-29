import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Bot, Workflow, Users, MessageSquare, Database } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "E-commerce Website & AI Chatbot",
    description: "Complete e-commerce solution with integrated AI chatbot for 24/7 customer support and lead qualification.",
    category: "Website + AI",
    technologies: ["Next.js", "AI Chatbot", "E-commerce", "Payment Processing"],
    results: ["40% increase in conversions", "24/7 customer support", "50% reduction in support tickets"],
    icon: Globe,
    badge: "Featured"
  },
  {
    title: "Lead Generation Automation System",
    description: "Automated lead generation and nurturing system that increased qualified leads by 300%.",
    category: "Automation",
    technologies: ["Zapier", "CRM Integration", "Email Marketing", "Analytics"],
    results: ["300% more qualified leads", "Automated follow-ups", "Real-time lead scoring"],
    icon: Users,
    badge: "High Impact"
  },
  {
    title: "Business Process Automation",
    description: "Custom automation workflows that saved 20+ hours per week and eliminated manual errors.",
    category: "Workflow",
    technologies: ["Custom APIs", "Database Integration", "Reporting", "Notifications"],
    results: ["20+ hours saved weekly", "Zero manual errors", "Real-time reporting"],
    icon: Workflow,
    badge: "Efficiency"
  },
  {
    title: "CRM Setup & Training",
    description: "Complete CRM implementation with custom workflows and team training for a growing sales team.",
    category: "CRM",
    technologies: ["Salesforce", "Custom Fields", "Workflows", "Training"],
    results: ["100% team adoption", "Improved sales tracking", "Better customer insights"],
    icon: Database,
    badge: "Organization"
  },
  {
    title: "Automated Outreach Campaign",
    description: "Personalized outreach system that generated 200+ qualified meetings in 3 months.",
    category: "Outreach",
    technologies: ["Personalization", "A/B Testing", "CRM Integration", "Analytics"],
    results: ["200+ qualified meetings", "Personalized messaging", "Measurable ROI"],
    icon: MessageSquare,
    badge: "Conversion"
  },
  {
    title: "AI Customer Support Bot",
    description: "Intelligent chatbot that handles 80% of customer inquiries automatically with human handoff.",
    category: "AI",
    technologies: ["Natural Language Processing", "Integration APIs", "Analytics", "Human Handoff"],
    results: ["80% automated responses", "24/7 availability", "Improved customer satisfaction"],
    icon: Bot,
    badge: "AI-Powered"
  }
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Projects</Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Featured Work
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                             Real projects with real results. Here are some of the solutions I&apos;ve built 
               that have transformed businesses and driven measurable outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    {project.badge && (
                      <Badge variant="outline" className="text-xs">
                        {project.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Results</h4>
                      <ul className="space-y-1">
                        {project.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Ready to See Similar Results?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                             Every project is unique, but the results speak for themselves. 
               Let&apos;s discuss how we can achieve similar outcomes for your business.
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 bg-background/50 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">50+</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Projects Completed</h3>
                <p className="text-muted-foreground">Successfully delivered solutions across various industries</p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-background/50 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Client Satisfaction</h3>
                <p className="text-muted-foreground">Every client has been satisfied with their results</p>
              </CardContent>
            </Card>

            <Card className="border-0 bg-background/50 backdrop-blur-sm text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">300%</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Average ROI</h3>
                <p className="text-muted-foreground">Clients typically see significant returns on their investment</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

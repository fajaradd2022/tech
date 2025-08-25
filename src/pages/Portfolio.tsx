import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Calendar } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform RetailMax",
      description: "Platform e-commerce lengkap dengan sistem inventory, payment gateway, dan analytics dashboard untuk retail modern.",
      category: "Website Builder",
      technologies: ["React", "Node.js", "PostgreSQL", "Payment Gateway"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "PT RetailMax Indonesia",
      status: "Completed"
    },
    {
      title: "Network Infrastructure Bank Mandiri",
      description: "Implementasi infrastruktur jaringan skala enterprise dengan high availability dan security untuk sektor perbankan.",
      category: "IT Networking",
      technologies: ["Cisco", "Firewall", "Load Balancer", "Monitoring"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "Bank Mandiri",
      status: "Completed"
    },
    {
      title: "Manufacturing Automation System",
      description: "Sistem otomasi pabrik terintegrasi dengan IoT sensors dan real-time monitoring untuk optimasi produksi.",
      category: "Otomasi",
      technologies: ["IoT", "Python", "SCADA", "Machine Learning"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "PT Manufaktur Jaya",
      status: "Ongoing"
    },
    {
      title: "Corporate Website Startup TechNova",
      description: "Website corporate modern dengan CMS custom, SEO optimization, dan integrasi media sosial.",
      category: "Website Builder",
      technologies: ["Next.js", "Strapi CMS", "SEO", "Analytics"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "TechNova Startup",
      status: "Completed"
    },
    {
      title: "Hospital IT Infrastructure",
      description: "Pengadaan dan implementasi sistem IT rumah sakit meliputi SIMRS, networking, dan backup systems.",
      category: "Pengadaan IT",
      technologies: ["SIMRS", "Backup Systems", "Network Security", "Hardware"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "RS Sehat Sentosa",
      status: "Completed"
    },
    {
      title: "Smart Office Automation",
      description: "Implementasi smart office dengan sistem otomasi pencahayaan, AC, security, dan meeting room booking.",
      category: "Otomasi",
      technologies: ["IoT", "Smart Sensors", "Mobile App", "Cloud Integration"],
      image: "/api/placeholder/600/400",
      date: "2023",
      client: "PT Digital Office",
      status: "Completed"
    }
  ];

  const categories = ["Semua", "Website Builder", "IT Networking", "Otomasi", "Pengadaan IT"];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-24 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Portfolio Proyek
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Showcase proyek-proyek IT terbaik yang telah kami kerjakan untuk berbagai klien dari berbagai industri
            </p>
            <div className="flex flex-wrap justify-center gap-3 animate-fade-in">
              {categories.map((category, index) => (
                <Button 
                  key={index} 
                  variant={index === 0 ? "secondary" : "glass"} 
                  size="sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-elegant overflow-hidden">
                  <div className="aspect-video bg-gradient-primary relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-primary/90 flex items-center justify-center">
                      <div className="text-center text-white">
                        <h3 className="text-lg font-semibold mb-2">{project.category}</h3>
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                          <ExternalLink className="h-8 w-8" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="mb-2">
                        {project.category}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {project.date}
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Klien: {project.client}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <Badge 
                        variant={project.status === "Completed" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {project.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Detail
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Tertarik dengan Proyek Kami?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Mari diskusikan proyek IT Anda berikutnya. Tim ahli kami siap membantu mewujudkan visi teknologi bisnis Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Diskusi Proyek
              </Button>
              <Button variant="outline" size="lg">
                Lihat Layanan
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Globe, 
  Network, 
  Cog, 
  ShoppingCart, 
  Users, 
  Award, 
  TrendingUp,
  CheckCircle,
  Star,
  Play,
  MessageCircle,
  Phone,
  Mail,
  Zap,
  Shield,
  Clock,
  Headphones
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const services = [
    {
      icon: Globe,
      title: "Website Builder",
      description: "Solusi lengkap pembuatan website profesional untuk bisnis Anda dengan desain modern dan fitur terdepan.",
      features: ["Responsive Design", "SEO Optimized", "CMS Friendly", "E-commerce Ready"]
    },
    {
      icon: Network,
      title: "IT Networking",
      description: "Infrastruktur jaringan yang handal dan aman untuk mendukung operasional bisnis perusahaan Anda.",
      features: ["Network Security", "24/7 Monitoring", "Scalable Solution", "Expert Support"]
    },
    {
      icon: Cog,
      title: "Otomasi Sistem",
      description: "Otomatisasi proses bisnis untuk meningkatkan efisiensi dan produktivitas operasional perusahaan.",
      features: ["Process Automation", "Workflow Management", "Custom Integration", "Real-time Analytics"]
    },
    {
      icon: ShoppingCart,
      title: "Pengadaan Perangkat IT",
      description: "Penyediaan perangkat IT berkualitas dengan harga kompetitif dan dukungan maintenance terpercaya.",
      features: ["Quality Hardware", "Competitive Price", "Warranty Support", "Fast Delivery"]
    }
  ];

  const stats = [
    { number: "200+", label: "Respon Cepat", icon: Zap },
    { number: "500+", label: "Garansi Uptime", icon: Shield },
    { number: "99.9%", label: "Dukungan 24/7", icon: Headphones },
    { number: "24/7", label: "Layanan Terpercaya", icon: Award }
  ];

  const testimonials = [
    {
      name: "Budi Santoso",
      position: "IT Manager",
      company: "PT. Teknologi Maju",
      content: "Mandala Tech memberikan solusi IT terbaik untuk perusahaan kami. Layanan professional dan hasil yang melampaui ekspektasi.",
      rating: 5
    },
    {
      name: "Sarah Wijaya", 
      position: "CEO",
      company: "StartupIndo",
      content: "Website yang dibuat oleh tim Mandala Tech sangat membantu meningkatkan online presence dan penjualan kami secara signifikan.",
      rating: 5
    },
    {
      name: "Ahmad Pratama",
      position: "Operations Director", 
      company: "PT. Manufaktur Jaya",
      content: "Sistem otomasi yang diimplementasikan berhasil meningkatkan efisiensi produksi hingga 40%. Sangat merekomendasikan!",
      rating: 5
    }
  ];

  const portfolioPreview = [
    {
      title: "E-Commerce Platform",
      category: "Website Builder",
      client: "RetailMax",
      image: "/api/placeholder/400/300"
    },
    {
      title: "Network Infrastructure",
      category: "IT Networking", 
      client: "Bank Mandiri",
      image: "/api/placeholder/400/300"
    },
    {
      title: "Manufacturing Automation",
      category: "Otomasi",
      client: "PT Manufaktur",
      image: "/api/placeholder/400/300"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center py-20 px-4 bg-gradient-hero"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto text-center text-white">
              <Badge variant="secondary" className="mb-6 animate-fade-in">
                🚀 Solusi IT Terdepan Indonesia
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
                Mandala Teknologi
                <span className="block gradient-text bg-gradient-secondary bg-clip-text text-transparent">
                  Cerdas
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed animate-fade-in">
                Transformasi digital untuk bisnis masa depan dengan layanan <strong>Website Builder</strong>, <strong>IT Networking</strong>, <strong>Otomasi</strong>, dan <strong>Pengadaan Perangkat IT</strong> terpercaya.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
                <Button variant="hero" size="xl">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Link to="/portfolio">
                  <Button variant="glass" size="xl" className="text-white hover:text-white">
                    <Play className="mr-2 h-5 w-5" />
                    Lihat Portfolio
                  </Button>
                </Link>
              </div>
              
              {/* Quick Contact */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in">
                <div className="flex items-center space-x-2 text-white/80">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span className="text-sm">+62 21 1234 5678</span>
                </div>
                <div className="flex items-center space-x-2 text-white/80">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span className="text-sm">info@mandalatech.com</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-1/4 left-10 w-20 h-20 bg-secondary/20 rounded-full animate-float"></div>
          <div className="absolute bottom-1/4 right-10 w-16 h-16 bg-accent/20 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 bg-primary text-white">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center animate-fade-in">
                  <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Layanan Unggulan</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Solusi IT Terlengkap untuk
                <span className="block text-primary"> Bisnis Modern</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Kami menyediakan layanan IT komprehensif yang disesuaikan dengan kebutuhan spesifik perusahaan Anda untuk mendorong pertumbuhan dan efisiensi operasional.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-accent mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="group-hover:variant-primary transition-all">
                      Pelajari Lebih Lanjut
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Portfolio Terbaru</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Proyek yang Telah 
                <span className="text-primary"> Kami Kerjakan</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Lihat berbagai proyek IT sukses yang telah kami selesaikan untuk klien dari berbagai industri
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {portfolioPreview.map((project, index) => (
                <Card key={index} className="group hover-lift border-0 shadow-elegant overflow-hidden">
                  <div className="aspect-video bg-gradient-primary relative">
                    <div className="absolute inset-0 gradient-primary flex items-center justify-center">
                      <div className="text-center text-white">
                        <h4 className="font-semibold text-lg mb-2">{project.category}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {project.client}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Proyek {project.category.toLowerCase()} untuk {project.client}
                    </p>
                    <Button variant="ghost" size="sm" className="w-full">
                      Lihat Detail
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Link to="/portfolio">
                <Button variant="hero" size="lg">
                  Lihat Semua Portfolio
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Testimoni Klien</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Apa Kata <span className="text-primary">Klien Kami</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Kepuasan dan kepercayaan klien adalah prioritas utama kami
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover-lift border-0 shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 leading-relaxed italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mr-4">
                        <span className="text-white font-semibold text-sm">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.position}, {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-hero text-white relative overflow-hidden">
          <div className="container mx-auto relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Siap Mentransformasi
                <span className="block">Bisnis Anda?</span>
              </h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
                Konsultasikan kebutuhan IT perusahaan Anda dengan tim ahli kami. Dapatkan solusi terbaik untuk mengoptimalkan performa bisnis Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button variant="secondary" size="xl">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Konsultasi Gratis Sekarang
                </Button>
                <Button variant="glass" size="xl">
                  <Phone className="mr-2 h-5 w-5" />
                  Hubungi Kami
                </Button>
              </div>
              <p className="text-sm text-white/70">
                Respons dalam 24 jam • Konsultasi gratis • No obligation
              </p>
            </div>
          </div>
          
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-secondary rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

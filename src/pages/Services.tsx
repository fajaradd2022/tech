import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Network, Cog, ShoppingCart, ArrowRight, CheckCircle } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Website Builder",
      description: "Solusi lengkap pembuatan website profesional untuk bisnis Anda",
      features: ["Desain Responsif", "SEO Optimized", "CMS User-Friendly", "E-commerce Ready"],
      price: "Mulai dari Rp 5.000.000"
    },
    {
      icon: Network,
      title: "IT Networking",
      description: "Infrastruktur jaringan yang handal untuk mendukung operasional bisnis",
      features: ["Network Security", "Wireless Solutions", "Server Management", "24/7 Monitoring"],
      price: "Mulai dari Rp 10.000.000"
    },
    {
      icon: Cog,
      title: "Otomasi Sistem",
      description: "Otomatisasi proses bisnis untuk meningkatkan efisiensi operasional",
      features: ["Process Automation", "Workflow Management", "Integration Services", "Custom Development"],
      price: "Konsultasi Gratis"
    },
    {
      icon: ShoppingCart,
      title: "Pengadaan Perangkat IT",
      description: "Penyediaan perangkat IT berkualitas dengan harga kompetitif",
      features: ["Hardware Procurement", "Software Licensing", "Maintenance Support", "Warranty Service"],
      price: "Sesuai Kebutuhan"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-24 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Layanan IT Profesional
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Solusi teknologi informasi terdepan untuk mengoptimalkan performa bisnis Anda dengan layanan berkualitas tinggi
            </p>
            <Button variant="secondary" size="lg" className="animate-fade-in">
              Konsultasi Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Pilihan Layanan Kami</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Dapatkan solusi IT terbaik yang disesuaikan dengan kebutuhan spesifik bisnis Anda
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="hover-lift border-0 shadow-elegant">
                  <CardHeader>
                    <div className="w-16 h-16 gradient-primary rounded-xl flex items-center justify-center mb-4">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-accent mr-3" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-primary">{service.price}</span>
                      <Button variant="outline">
                        Pelajari Lebih Lanjut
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
              Siap Mengembangkan Bisnis Anda?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Hubungi tim ahli kami untuk konsultasi gratis dan dapatkan solusi IT yang tepat untuk bisnis Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Mulai Konsultasi
              </Button>
              <Button variant="outline" size="lg">
                Lihat Portfolio
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
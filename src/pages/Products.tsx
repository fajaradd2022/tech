import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Monitor, Server, Smartphone, Laptop, Shield, Cloud, CheckCircle, Star } from "lucide-react";

const Products = () => {
  const productCategories = [
    {
      id: "hardware",
      name: "Hardware",
      icon: Monitor,
      description: "Perangkat keras berkualitas tinggi untuk kebutuhan IT bisnis Anda"
    },
    {
      id: "software",
      name: "Software",
      icon: Cloud,
      description: "Solusi perangkat lunak terdepan untuk optimasi operasional"
    },
    {
      id: "security",
      name: "Security",
      icon: Shield,
      description: "Produk keamanan IT untuk melindungi aset digital perusahaan"
    }
  ];

  const products = {
    hardware: [
      {
        name: "Dell PowerEdge R750 Server",
        category: "Server",
        price: "Rp 45.000.000",
        rating: 4.9,
        description: "Server enterprise dengan performa tinggi untuk aplikasi critical business",
        features: ["Intel Xeon Processor", "128GB RAM", "2TB NVMe SSD", "Redundant Power Supply"],
        inStock: true,
        popular: true
      },
      {
        name: "Cisco Catalyst 9300 Switch",
        category: "Networking",
        price: "Rp 25.000.000",
        rating: 4.8,
        description: "Managed switch dengan fitur security dan automation untuk enterprise",
        features: ["48 Port Gigabit", "4x10G Uplinks", "Advanced Security", "Network Automation"],
        inStock: true,
        popular: false
      },
      {
        name: "HP EliteBook 850 G9",
        category: "Laptop",
        price: "Rp 18.000.000",
        rating: 4.7,
        description: "Laptop bisnis premium dengan fitur keamanan dan performa tinggi",
        features: ["Intel Core i7", "16GB RAM", "512GB SSD", "Fingerprint Reader"],
        inStock: true,
        popular: true
      }
    ],
    software: [
      {
        name: "Microsoft Office 365 Business",
        category: "Productivity",
        price: "Rp 200.000/bulan",
        rating: 4.9,
        description: "Suite produktivitas lengkap dengan cloud storage dan collaboration tools",
        features: ["Word, Excel, PowerPoint", "1TB OneDrive Storage", "Teams Collaboration", "24/7 Support"],
        inStock: true,
        popular: true
      },
      {
        name: "Adobe Creative Suite",
        category: "Design",
        price: "Rp 900.000/bulan",
        rating: 4.8,
        description: "Tools design profesional untuk kebutuhan kreatif dan marketing",
        features: ["Photoshop, Illustrator, InDesign", "100GB Cloud Storage", "Premium Fonts", "Mobile Apps"],
        inStock: true,
        popular: false
      },
      {
        name: "Salesforce CRM Professional",
        category: "CRM",
        price: "Rp 1.200.000/bulan",
        rating: 4.9,
        description: "Platform CRM terdepan untuk manajemen pelanggan dan sales",
        features: ["Lead Management", "Sales Forecasting", "Custom Reports", "Mobile Access"],
        inStock: true,
        popular: true
      }
    ],
    security: [
      {
        name: "Kaspersky Endpoint Security",
        category: "Antivirus",
        price: "Rp 350.000/device/tahun",
        rating: 4.8,
        description: "Perlindungan endpoint komprehensif untuk bisnis dari berbagai ancaman cyber",
        features: ["Real-time Protection", "Web Filtering", "Application Control", "Centralized Management"],
        inStock: true,
        popular: true
      },
      {
        name: "Fortinet FortiGate Firewall",
        category: "Network Security",
        price: "Rp 15.000.000",
        rating: 4.9,
        description: "Next-generation firewall dengan AI-powered security untuk jaringan enterprise",
        features: ["Advanced Threat Protection", "VPN Support", "Intrusion Prevention", "SD-WAN Ready"],
        inStock: true,
        popular: false
      },
      {
        name: "Veeam Backup & Replication",
        category: "Backup",
        price: "Rp 2.500.000/tahun",
        rating: 4.8,
        description: "Solusi backup dan disaster recovery untuk virtualized environments",
        features: ["Instant VM Recovery", "Cloud Backup", "Replication", "Monitoring Dashboard"],
        inStock: true,
        popular: true
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-24 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Produk IT Terpercaya
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Dapatkan perangkat keras dan lunak berkualitas tinggi dari brand-brand terpercaya dunia dengan dukungan penuh dari tim ahli kami
            </p>
            <Button variant="secondary" size="lg" className="animate-fade-in">
              Jelajahi Produk
            </Button>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>
        </section>

        {/* Product Categories */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Kategori Produk</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Temukan produk IT yang sesuai dengan kebutuhan bisnis Anda dari berbagai kategori terlengkap
              </p>
            </div>

            <Tabs defaultValue="hardware" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                {productCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="flex items-center space-x-2">
                    <category.icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {productCategories.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <div className="mb-8 text-center">
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products[category.id as keyof typeof products].map((product, index) => (
                      <Card key={index} className="hover-lift border-0 shadow-elegant">
                        <CardHeader>
                          <div className="flex justify-between items-start mb-2">
                            <Badge variant="secondary">{product.category}</Badge>
                            <div className="flex items-center space-x-1">
                              {product.popular && (
                                <Badge variant="destructive" className="text-xs">Popular</Badge>
                              )}
                              <div className="flex items-center">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-xs ml-1">{product.rating}</span>
                              </div>
                            </div>
                          </div>
                          <CardTitle className="text-xl">{product.name}</CardTitle>
                          <CardDescription>{product.description}</CardDescription>
                        </CardHeader>
                        
                        <CardContent>
                          <ul className="space-y-2 mb-6">
                            {product.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center text-sm">
                                <CheckCircle className="h-3 w-3 text-accent mr-2" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                          
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-2xl font-bold text-primary">{product.price}</span>
                            <Badge variant={product.inStock ? "default" : "secondary"}>
                              {product.inStock ? "Tersedia" : "Pre-order"}
                            </Badge>
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button variant="default" className="flex-1">
                              Beli Sekarang
                            </Button>
                            <Button variant="outline" size="icon">
                              <Monitor className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Butuh Konsultasi Produk?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Tim ahli kami siap membantu Anda memilih produk IT yang tepat sesuai kebutuhan dan budget perusahaan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Konsultasi Gratis
              </Button>
              <Button variant="outline" size="lg">
                Download Katalog
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
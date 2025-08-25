import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat Kantor",
      details: [
        "Jl. Sudirman No. 123, Jakarta Pusat",
        "Jakarta 10220, Indonesia"
      ]
    },
    {
      icon: Phone,
      title: "Telepon",
      details: [
        "+62 21 1234 5678",
        "+62 812 3456 7890"
      ]
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "info@mandalatech.com",
        "support@mandalatech.com"
      ]
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 08:00 - 17:00",
        "Sabtu: 08:00 - 12:00"
      ]
    }
  ];

  const services = [
    "Website Builder",
    "IT Networking", 
    "Otomasi Sistem",
    "Pengadaan Perangkat IT",
    "Konsultasi IT",
    "Maintenance & Support"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-24 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Hubungi Kami
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Tim ahli kami siap membantu Anda menemukan solusi IT terbaik untuk mengembangkan bisnis Anda
            </p>
            <Button variant="secondary" size="lg" className="animate-fade-in">
              <MessageCircle className="mr-2 h-5 w-5" />
              Live Chat
            </Button>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <Card className="border-0 shadow-elegant">
                  <CardHeader>
                    <CardTitle className="text-2xl">Kirim Pesan</CardTitle>
                    <CardDescription>
                      Isi form di bawah ini dan tim kami akan merespons dalam 24 jam
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">Nama Depan</Label>
                        <Input id="firstName" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Nama Belakang</Label>
                        <Input id="lastName" placeholder="Doe" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@company.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Nomor Telepon</Label>
                      <Input id="phone" type="tel" placeholder="+62 812 3456 7890" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="company">Nama Perusahaan</Label>
                      <Input id="company" placeholder="PT. Contoh Perusahaan" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service">Layanan yang Dibutuhkan</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih layanan" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service, index) => (
                            <SelectItem key={index} value={service.toLowerCase().replace(/\s+/g, '-')}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="budget">Estimasi Budget</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih range budget" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-10m">&lt; Rp 10 Juta</SelectItem>
                          <SelectItem value="10m-50m">Rp 10 - 50 Juta</SelectItem>
                          <SelectItem value="50m-100m">Rp 50 - 100 Juta</SelectItem>
                          <SelectItem value="over-100m">&gt; Rp 100 Juta</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Pesan</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Ceritakan kebutuhan IT perusahaan Anda..."
                        rows={5}
                      />
                    </div>
                    
                    <Button variant="hero" size="lg" className="w-full">
                      <Send className="mr-2 h-4 w-4" />
                      Kirim Pesan
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Informasi Kontak</h2>
                  <p className="text-muted-foreground text-lg">
                    Kami siap membantu Anda dengan solusi IT terbaik untuk bisnis Anda
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <Card key={index} className="hover-lift border-0 shadow-elegant">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                            <info.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Map Placeholder */}
                <Card className="border-0 shadow-elegant overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-secondary flex items-center justify-center">
                      <div className="text-center text-white">
                        <MapPin className="h-16 w-16 mx-auto mb-4" />
                        <p className="text-lg font-semibold">Lokasi Kantor</p>
                        <p className="text-sm opacity-90">Jakarta Pusat</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-0 shadow-elegant gradient-card">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold mb-4 text-primary">Butuh Bantuan Cepat?</h3>
                    <p className="text-muted-foreground mb-6">
                      Tim support kami tersedia untuk membantu Anda
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button variant="futuristic" className="flex-1">
                        <Phone className="mr-2 h-4 w-4" />
                        Telepon Sekarang
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum seputar layanan IT kami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Lihat FAQ
              </Button>
              <Button variant="outline" size="lg">
                Panduan Layanan
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
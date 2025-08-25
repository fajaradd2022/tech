import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Send,
  Globe,
  Network,
  Cog,
  ShoppingCart
} from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Website Builder", href: "/layanan", icon: Globe },
    { name: "IT Networking", href: "/layanan", icon: Network },
    { name: "Otomasi Sistem", href: "/layanan", icon: Cog },
    { name: "Pengadaan IT", href: "/layanan", icon: ShoppingCart }
  ];

  const quickLinks = [
    { name: "Tentang Kami", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Produk", href: "/produk" },
    { name: "Blog", href: "/blog" },
    { name: "Karir", href: "/" },
    { name: "FAQ", href: "/" }
  ];

  const resources = [
    { name: "Dokumentasi", href: "/" },
    { name: "Panduan", href: "/" },
    { name: "Support Center", href: "/" },
    { name: "Download", href: "/" },
    { name: "System Status", href: "/" },
    { name: "Privacy Policy", href: "/" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white">Mandala</span>
                <span className="text-sm text-white/70 -mt-1">Teknologi Cerdas</span>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Solusi IT terdepan untuk mengoptimalkan performa bisnis Anda dengan teknologi terbaru dan layanan berkualitas tinggi.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-secondary" />
                <span className="text-sm text-white/80">Jl. Sudirman No. 123, Jakarta Pusat</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-secondary" />
                <span className="text-sm text-white/80">+62 21 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-secondary" />
                <span className="text-sm text-white/80">info@mandalatech.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Layanan Kami</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.href} 
                    className="flex items-center space-x-2 text-white/80 hover:text-secondary transition-colors group"
                  >
                    <service.icon className="h-4 w-4 text-secondary group-hover:scale-110 transition-transform" />
                    <span className="text-sm">{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Tautan Cepat</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href} 
                    className="text-sm text-white/80 hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-lg mb-4 mt-8 text-white">Resources</h3>
            <ul className="space-y-3">
              {resources.slice(0, 3).map((resource, index) => (
                <li key={index}>
                  <Link 
                    to={resource.href} 
                    className="text-sm text-white/80 hover:text-secondary transition-colors"
                  >
                    {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Newsletter</h3>
            <p className="text-sm text-white/80 mb-4 leading-relaxed">
              Dapatkan update terbaru tentang teknologi dan tips IT untuk bisnis Anda.
            </p>
            <div className="space-y-3">
              <Input 
                placeholder="Email address" 
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button variant="secondary" size="sm" className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4 text-white">Ikuti Kami</h4>
              <div className="flex space-x-3">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <Button 
                    key={index} 
                    variant="ghost" 
                    size="icon" 
                    className="hover:bg-secondary/20 hover:text-secondary"
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-white/80">
              © {currentYear} Mandala Teknologi Cerdas. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/" className="text-white/80 hover:text-secondary transition-colors">
                Terms of Service
              </Link>
              <Link to="/" className="text-white/80 hover:text-secondary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/" className="text-white/80 hover:text-secondary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
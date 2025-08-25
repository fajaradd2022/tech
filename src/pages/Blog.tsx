import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Calendar, User, Clock, Search, TrendingUp, BookOpen, ArrowRight } from "lucide-react";

const Blog = () => {
  const featuredPost = {
    title: "Tren Teknologi 2024: AI, Cloud Computing, dan Cybersecurity",
    excerpt: "Eksplorasi mendalam tentang tren teknologi terbaru yang akan membentuk landscape bisnis di tahun 2024 dan bagaimana perusahaan dapat mempersiapkan diri.",
    author: "Tim Editorial Mandala Tech",
    date: "15 Januari 2024",
    readTime: "8 menit",
    category: "Technology Trends",
    image: "/api/placeholder/800/400"
  };

  const blogPosts = [
    {
      title: "Cara Memilih Website Builder yang Tepat untuk Bisnis Anda",
      excerpt: "Panduan lengkap memilih platform website builder yang sesuai dengan kebutuhan bisnis, budget, dan tujuan digital marketing Anda.",
      author: "Sarah Wijaya",
      date: "12 Januari 2024",
      readTime: "6 menit",
      category: "Website Development",
      featured: false
    },
    {
      title: "Implementasi Network Security: Best Practices untuk SME",
      excerpt: "Strategi keamanan jaringan yang efektif untuk usaha kecil menengah, mulai dari firewall hingga monitoring sistem.",
      author: "Budi Santoso",
      date: "10 Januari 2024",
      readTime: "10 menit",
      category: "Network Security",
      featured: true
    },
    {
      title: "Otomasi Proses Bisnis: Meningkatkan Efisiensi Operasional",
      excerpt: "Bagaimana teknologi otomasi dapat mengoptimalkan workflow perusahaan dan mengurangi biaya operasional secara signifikan.",
      author: "Andi Pratama",
      date: "8 Januari 2024",
      readTime: "7 menit",
      category: "Business Automation",
      featured: false
    },
    {
      title: "Cloud Migration: Strategi dan Tahapan yang Perlu Diperhatikan",
      excerpt: "Panduan step-by-step untuk migrasi ke cloud computing, termasuk assessment, planning, dan best practices implementation.",
      author: "Maya Sari",
      date: "5 Januari 2024",
      readTime: "12 menit",
      category: "Cloud Computing",
      featured: true
    },
    {
      title: "ROI IT Investment: Cara Mengukur Keberhasilan Proyek Teknologi",
      excerpt: "Metrik dan KPI penting untuk mengukur return on investment dalam proyek implementasi teknologi di perusahaan.",
      author: "Rizki Hermawan",
      date: "3 Januari 2024",
      readTime: "9 menit",
      category: "IT Strategy",
      featured: false
    },
    {
      title: "Backup & Disaster Recovery: Perlindungan Data yang Efektif",
      excerpt: "Strategi backup data dan disaster recovery planning untuk memastikan business continuity dalam situasi darurat.",
      author: "Dian Kusuma",
      date: "1 Januari 2024",
      readTime: "8 menit",
      category: "Data Management",
      featured: false
    }
  ];

  const categories = [
    "Technology Trends",
    "Website Development", 
    "Network Security",
    "Business Automation",
    "Cloud Computing",
    "IT Strategy",
    "Data Management"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-24 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
              Blog & Insights
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in">
              Dapatkan wawasan terbaru tentang teknologi, tips implementasi IT, dan strategi digital untuk mengembangkan bisnis Anda
            </p>
            <div className="max-w-md mx-auto relative animate-fade-in">
              <Input 
                placeholder="Cari artikel..." 
                className="pl-12 bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/70" />
            </div>
          </div>
          <div className="absolute inset-0 bg-black/20"></div>
        </section>

        {/* Featured Article */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Artikel Pilihan</h2>
              <p className="text-lg text-muted-foreground">
                Artikel terbaru dan paling populer dari tim ahli kami
              </p>
            </div>

            <Card className="mb-16 overflow-hidden hover-lift border-0 shadow-elegant">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="aspect-video md:h-full bg-gradient-primary flex items-center justify-center">
                    <div className="text-center text-white">
                      <TrendingUp className="h-16 w-16 mx-auto mb-4" />
                      <p className="text-lg font-semibold">Featured Article</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <Badge variant="secondary" className="mb-4">
                    {featuredPost.category}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {featuredPost.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                  </div>
                  <Button variant="hero">
                    Baca Selengkapnya
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="pb-20 px-4">
          <div className="container mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Main Content */}
              <div className="lg:w-2/3">
                <div className="grid md:grid-cols-2 gap-6">
                  {blogPosts.map((post, index) => (
                    <Card key={index} className="hover-lift border-0 shadow-elegant">
                      <div className="aspect-video bg-gradient-secondary flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-white" />
                      </div>
                      
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant={post.featured ? "default" : "secondary"}>
                            {post.category}
                          </Badge>
                          {post.featured && (
                            <Badge variant="destructive" className="text-xs">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg hover:text-primary transition-colors cursor-pointer">
                          {post.title}
                        </CardTitle>
                        <CardDescription className="leading-relaxed">
                          {post.excerpt}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent>
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                          <div className="flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            {post.author}
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {post.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {post.readTime}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full">
                          Baca Artikel
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:w-1/3">
                <Card className="p-6 mb-6 border-0 shadow-elegant">
                  <h3 className="text-xl font-bold mb-4">Kategori</h3>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <Button key={index} variant="ghost" className="w-full justify-start">
                        {category}
                      </Button>
                    ))}
                  </div>
                </Card>

                <Card className="p-6 border-0 shadow-elegant">
                  <h3 className="text-xl font-bold mb-4">Newsletter</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Dapatkan update artikel terbaru dan insights teknologi langsung di inbox Anda.
                  </p>
                  <div className="space-y-3">
                    <Input placeholder="Email address" />
                    <Button variant="default" className="w-full">
                      Subscribe
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
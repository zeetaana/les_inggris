/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  CheckCircle2, 
  MessageCircle, 
  ArrowRight, 
  Menu, 
  X, 
  Star,
  Globe,
  Clock,
  ShieldCheck,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone
} from 'lucide-react';
import { Link } from 'react-scroll';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', to: 'hero' },
    { name: 'Tentang', to: 'about' },
    { name: 'Program', to: 'programs' },
    { name: 'Keunggulan', to: 'features' },
    { name: 'Testimoni', to: 'testimonials' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass-nav py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="hero" smooth={true} className="flex items-center gap-2 cursor-pointer group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Bright<span className="text-primary">English</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              offset={-80}
              className="text-sm font-medium text-slate-600 hover:text-primary cursor-pointer transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/6281234567890?text=Halo%20Bright%20English,%20saya%20ingin%20tanya%20tentang%20program%20kursus."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
          >
            Daftar Sekarang
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  offset={-80}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-600 hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://wa.me/6281234567890"
                className="bg-primary text-white px-6 py-3 rounded-xl text-center font-semibold"
              >
                Hubungi WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <Star size={16} fill="currentColor" />
            <span>Kursus Bahasa Inggris No. 1 di Indonesia</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Kuasai Bahasa Inggris <br />
            <span className="text-primary">Dengan Percaya Diri</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            Metode pembelajaran interaktif yang dirancang khusus untuk membantu Anda berbicara bahasa Inggris dengan lancar dalam waktu singkat. Bergabunglah dengan 5000+ alumni sukses kami.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="https://wa.me/6281234567890"
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/25 transition-all hover:-translate-y-1"
            >
              <MessageCircle size={20} />
              Konsultasi Gratis
            </a>
            <Link 
              to="programs" 
              smooth={true}
              className="flex items-center gap-2 bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary px-8 py-4 rounded-2xl font-bold text-lg transition-all cursor-pointer"
            >
              Lihat Program
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                  <img 
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    alt="User" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm text-slate-500 font-medium">Dipercaya oleh 5,000+ Siswa</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop" 
              alt="English Class" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl" />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-8 top-1/4 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Success Rate</p>
                <p className="text-lg font-bold text-slate-900">98%</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Tentang Kami</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Membangun Masa Depan Melalui <br />
              <span className="text-primary">Kemampuan Berbahasa</span>
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Bright English Course didirikan dengan visi untuk mendemokrasikan kemampuan bahasa Inggris yang berkualitas. Kami percaya bahwa bahasa adalah kunci untuk membuka pintu peluang global.
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Kurikulum berstandar internasional (CEFR)",
                "Pengajar profesional & berpengalaman",
                "Lingkungan belajar yang suportif",
                "Fokus pada kemampuan berbicara (Speaking)"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-100">
              <div>
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-sm text-slate-500">Tahun Pengalaman</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-slate-500">Native Teachers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-slate-500">Kepuasan Siswa</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
             <div className="rounded-[2rem] overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop" 
                alt="Students" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
               />
             </div>
             <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-3xl shadow-2xl text-white hidden sm:block">
                <p className="text-4xl font-bold mb-1">5k+</p>
                <p className="text-sm opacity-80">Siswa Aktif & Alumni</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Programs = () => {
  const programs = [
    {
      title: "English for Kids",
      age: "Usia 5-12 Tahun",
      desc: "Belajar bahasa Inggris dengan cara yang menyenangkan melalui permainan, lagu, dan aktivitas kreatif.",
      icon: <Users className="text-blue-500" />,
      color: "bg-blue-50",
      features: ["Visual Learning", "Fun Activities", "Basic Vocabulary"]
    },
    {
      title: "English for Teens",
      age: "Usia 13-18 Tahun",
      desc: "Mempersiapkan remaja untuk tantangan akademik dan komunikasi sosial dengan kurikulum yang relevan.",
      icon: <BookOpen className="text-purple-500" />,
      color: "bg-purple-50",
      features: ["Grammar Mastery", "Public Speaking", "Exam Prep"]
    },
    {
      title: "English for Adults",
      age: "Usia 19+ Tahun",
      desc: "Program intensif untuk profesional dan mahasiswa yang ingin meningkatkan karir dan studi lanjut.",
      icon: <GraduationCap className="text-emerald-500" />,
      color: "bg-emerald-50",
      features: ["Business English", "IELTS/TOEFL", "Fluency Focus"]
    }
  ];

  return (
    <section id="programs" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Program Unggulan</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Pilih Program Yang Sesuai Untuk Anda</h3>
          <p className="text-lg text-slate-600">
            Kami menyediakan berbagai pilihan kelas yang disesuaikan dengan kebutuhan dan tingkatan usia Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full"
            >
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", p.color)}>
                {React.cloneElement(p.icon as React.ReactElement, { size: 32 })}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">{p.title}</h4>
              <p className="text-primary font-semibold text-sm mb-4">{p.age}</p>
              <p className="text-slate-600 mb-8 flex-grow">{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a 
                href={`https://wa.me/6281234567890?text=Halo,%20saya%20tertarik%20dengan%20program%20${p.title}`}
                className="w-full py-4 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all text-center"
              >
                Pilih Program
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Metode Interaktif",
      desc: "Siswa didorong untuk aktif berbicara sejak hari pertama kelas dimulai.",
      icon: <Globe />
    },
    {
      title: "Jadwal Fleksibel",
      desc: "Pilih waktu belajar yang paling sesuai dengan kesibukan harian Anda.",
      icon: <Clock />
    },
    {
      title: "Sertifikat Resmi",
      desc: "Dapatkan sertifikat yang diakui untuk kebutuhan akademik dan profesional.",
      icon: <ShieldCheck />
    },
    {
      title: "Biaya Terjangkau",
      desc: "Investasi pendidikan terbaik dengan sistem pembayaran yang memudahkan.",
      icon: <CheckCircle2 />
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-3xl overflow-hidden shadow-lg h-64">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop" alt="Feature 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg h-48">
                  <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop" alt="Feature 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg h-48">
                  <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop" alt="Feature 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg h-64">
                  <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop" alt="Feature 4" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Mengapa Memilih Kami?</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-8">Keunggulan Bright English Course</h3>
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i}>
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                    {React.cloneElement(f.icon as React.ReactElement, { size: 24 })}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Andi Pratama",
      role: "Mahasiswa",
      comment: "Berkat Bright English, skor IELTS saya naik drastis dari 5.5 ke 7.5 hanya dalam 3 bulan. Pengajarnya sangat sabar!",
      rating: 5
    },
    {
      name: "Siska Amelia",
      role: "Marketing Manager",
      comment: "Sekarang saya jauh lebih percaya diri saat presentasi di depan klien internasional. Metode speaking-nya benar-benar efektif.",
      rating: 5
    },
    {
      name: "Budi Santoso",
      role: "Orang Tua Siswa",
      comment: "Anak saya jadi suka belajar bahasa Inggris. Padahal dulu dia sangat takut. Terima kasih Bright English Course!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Testimoni</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-6">Apa Kata Mereka Tentang Kami?</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
              <div className="flex items-center gap-1 text-yellow-500 mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 italic mb-6">"{t.comment}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/testi${i}/100/100`} 
                    alt={t.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center">
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-6">
              Siap Memulai Perjalanan <br className="hidden lg:block" />
              Bahasa Inggris Anda?
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
              Jangan tunda lagi kesuksesan Anda. Daftar sekarang dan dapatkan diskon 20% untuk pendaftaran bulan ini!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://wa.me/6281234567890"
                className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl transition-all hover:scale-105"
              >
                Daftar Sekarang
              </a>
              <a 
                href="tel:+6281234567890"
                className="bg-primary-dark text-white border border-white/20 px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:bg-white/10"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
          {/* Decorative Circles */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Bright<span className="text-primary">English</span>
            </span>
          </div>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Lembaga kursus bahasa Inggris terpercaya dengan metode pembelajaran modern dan pengajar profesional.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Instagram size={20} />
            </a>
            <a href="https://facebook.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Facebook size={20} />
            </a>
            <a href="https://twitter.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Program Kami</h4>
          <ul className="space-y-4">
            <li><Link to="programs" smooth={true} className="hover:text-primary cursor-pointer">English for Kids</Link></li>
            <li><Link to="programs" smooth={true} className="hover:text-primary cursor-pointer">English for Teens</Link></li>
            <li><Link to="programs" smooth={true} className="hover:text-primary cursor-pointer">English for Adults</Link></li>
            <li><Link to="programs" smooth={true} className="hover:text-primary cursor-pointer">IELTS Preparation</Link></li>
            <li><Link to="programs" smooth={true} className="hover:text-primary cursor-pointer">TOEFL Preparation</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
          <ul className="space-y-4">
            <li><Link to="hero" smooth={true} className="hover:text-primary cursor-pointer">Beranda</Link></li>
            <li><Link to="about" smooth={true} className="hover:text-primary cursor-pointer">Tentang Kami</Link></li>
            <li><Link to="features" smooth={true} className="hover:text-primary cursor-pointer">Keunggulan</Link></li>
            <li><Link to="testimonials" smooth={true} className="hover:text-primary cursor-pointer">Testimoni</Link></li>
            <li><a href="https://wa.me/6281234567890" className="hover:text-primary">Kontak</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Hubungi Kami</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Globe size={20} className="text-primary shrink-0" />
              <span>Jl. Pendidikan No. 123, Jakarta Selatan, Indonesia</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-primary shrink-0" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-primary shrink-0" />
              <span>info@brightenglish.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Bright English Course. All rights reserved.</p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <div className="fade-in-section">
        <About />
      </div>
      <div className="fade-in-section">
        <Programs />
      </div>
      <div className="fade-in-section">
        <Features />
      </div>
      <div className="fade-in-section">
        <Testimonials />
      </div>
      <div className="fade-in-section">
        <CTA />
      </div>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}

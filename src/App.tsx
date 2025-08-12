import React, { useState } from 'react';
import { Play, Award, Users, Mail, Phone, MapPin, Instagram, Youtube, Video as Vimeo, Menu, X, Maximize2, Minimize2, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);
  const [expandedVideo, setExpandedVideo] = useState<number | null>(null);
  const [expandedPhoto, setExpandedPhoto] = useState<number | null>(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Função para fechar menu mobile ao clicar em link
  const handleMobileMenuClick = () => {
    setIsMenuOpen(false);
  };

  // Função para scroll suave
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    handleMobileMenuClick();
  };

  // Configuração do EmailJS
  const EMAILJS_SERVICE_ID = 'service_4l25byd';
  const EMAILJS_TEMPLATE_ID = 'template_o93kqct';
  const EMAILJS_PUBLIC_KEY = 'lga6EpMDdmqWeAZEM';

  // Galeria de fotos para o modal
  const photoGallery = [
    {
      id: 1,
      title: "Behind the Scenes - Set de Filmagem",
      url: "https://res.cloudinary.com/dawfc61oq/image/upload/v1754952624/MAR08407_lprhwc.jpg",
      description: "Equipe trabalhando durante as filmagens"
    },
    {
      id: 2,
      title: "Equipamentos Profissionais",
      url: "https://res.cloudinary.com/dawfc61oq/image/upload/v1754952621/MAR08397_jlrief.jpg",
      description: "Câmeras e equipamentos de alta qualidade"
    },
    {
      id: 3,
      title: "Estúdio de Gravação",
      url: "https://res.cloudinary.com/dawfc61oq/image/upload/v1754952624/MAR08402_et2kmz.jpg",
      description: "Ambiente controlado para gravações"
    },
    {
      id: 4,
      title: "Sessão de Direção",
      url: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Diretor coordenando a equipe"
    },
    {
      id: 5,
      title: "Iluminação Profissional",
      url: "https://images.pexels.com/photos/274131/pexels-photo-274131.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Setup de iluminação cinematográfica"
    },
    {
      id: 6,
      title: "Edição e Pós-Produção",
      url: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Processo de edição e finalização"
    },
    {
      id: 7,
      title: "Gravação Externa",
      url: "https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Filmagem em locação externa"
    },
    {
      id: 8,
      title: "Equipe de Produção",
      url: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Nossa equipe especializada"
    },
    {
      id: 9,
      title: "Câmera Cinematográfica",
      url: "https://images.pexels.com/photos/274937/pexels-photo-274937.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Equipamento profissional de filmagem"
    },
    {
      id: 10,
      title: "Microfones de Estúdio",
      url: "https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Captação de áudio profissional"
    },
    {
      id: 11,
      title: "Sala de Edição",
      url: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Ambiente de pós-produção"
    },
    {
      id: 12,
      title: "Claquete de Cinema",
      url: "https://images.pexels.com/photos/274131/pexels-photo-274131.jpeg?auto=compress&cs=tinysrgb&w=1600",
      description: "Símbolo da produção cinematográfica"
    }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Showreel Panart 2024",
      category: "Showreel",
      thumbnail: "https://vimeo.com/1109115590",
      duration: "2:45",
      videoUrl: "https://vimeo.com/1109115590",
      isVideo: true
    },
    {
      id: 2,
      title: "Potencia máxima em negócios",
      category: "Aftermovie",
      thumbnail: "https://vimeo.com/1109142174",
      duration: "1:11",
      videoUrl: "https://vimeo.com/1109142174",
      isVideo: true
    },
    {
      id: 3,
      title: "Festival Jazz & blues Macaé 2025",
      category: "Aftermovie",
      thumbnail: "https://vimeo.com/1109135224",
      duration: "1:11",
      videoUrl: "https://vimeo.com/1109135224",
      isVideo: true
    },
    {
      id: 4,
      title: "teste",
      category: "teste",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "1:31",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 5,
      title: "Behind the Scenes - Set de Filmagem",
      category: "Fotografia",
      thumbnail: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
      isPhoto: true
    },
    {
      id: 9,
      title: "Equipamentos Profissionais",
      category: "Fotografia",
      thumbnail: "https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=800",
      isPhoto: true
    },
    {
      id: 7,
      title: "Estúdio de Gravação",
      category: "Fotografia",
      thumbnail: "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=800",
      isPhoto: true
    },
    {
      id: 8,
      title: "Sessão de Direção",
      category: "Fotografia",
      thumbnail: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      isPhoto: true
    },
    {
      id: 6,
      title: "Vídeo Corporativo",
      category: "Institucional",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "2:15",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 10,
      title: "Comercial Publicitário",
      category: "Comercial",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "0:30",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 11,
      title: "Documentário Cultural",
      category: "Documentário",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "3:45",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 12,
      title: "Clipe Musical",
      category: "Musical",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "4:20",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 13,
      title: "Making Of",
      category: "Behind the Scenes",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "2:30",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 14,
      title: "Evento Corporativo",
      category: "Evento",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "5:10",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    },
    {
      id: 15,
      title: "Teaser Promocional",
      category: "Promocional",
      thumbnail: "https://vimeo.com/1109143910",
      duration: "1:00",
      videoUrl: "https://vimeo.com/1109143910",
      isVideo: true
    }
  ];

  const services = [
    {
      id: 1,
      icon: <Play className="w-8 h-8" />,
      title: "Produção de Vídeo",
      description: "Criação completa de conteúdo audiovisual, desde a pré-produção até a finalização.",
      detailedDescription: `Nossa equipe especializada oferece um serviço completo de produção audiovisual, cobrindo todas as etapas do processo criativo:

**Pré-Produção:**
• Desenvolvimento de roteiro e storyboard
• Planejamento de locações e casting
• Definição de cronograma e orçamento
• Briefing criativo e conceitual

**Produção:**
• Direção e coordenação de equipe
• Operação de câmeras profissionais 4K/8K
• Iluminação cinematográfica
• Captação de áudio profissional
• Direção de arte e cenografia

**Pós-Produção:**
• Edição e montagem
• Correção de cor e grading
• Motion graphics e animações
• Mixagem e masterização de áudio
• Entrega em múltiplos formatos

Trabalhamos com equipamentos de última geração e uma equipe experiente para garantir resultados excepcionais em cada projeto.`
    },
    {
      id: 2,
      icon: <Award className="w-8 h-8" />,
      title: "Direção Criativa",
      description: "Desenvolvimento de conceitos únicos e direção artística para projetos diferenciados.",
      detailedDescription: `Nossa direção criativa transforma ideias em experiências audiovisuais marcantes e memoráveis:

**Desenvolvimento Conceitual:**
• Brainstorming e ideação criativa
• Pesquisa de referências visuais
• Definição de linguagem visual
• Criação de mood boards

**Direção Artística:**
• Supervisão estética geral do projeto
• Coordenação de equipes criativas
• Definição de paleta de cores
• Escolha de trilha sonora e sound design

**Estratégia Visual:**
• Alinhamento com objetivos da marca
• Adaptação para diferentes plataformas
• Otimização para público-alvo
• Inovação em narrativa visual

**Acompanhamento:**
• Supervisão em todas as etapas
• Feedback contínuo e ajustes
• Garantia de qualidade criativa
• Entrega dentro do prazo estabelecido

Cada projeto recebe atenção personalizada para criar uma identidade visual única e impactante.`
    },
    {
      id: 3,
      icon: <Users className="w-8 h-8" />,
      title: "Transmissão Ao Vivo",
      description: "Profissionais experientes em Livestreams de palestras, workshops, cursos e reuniões.",
      detailedDescription: `Nossa equipe multidisciplinar reúne os melhores profissionais do mercado audiovisual:

**Direção e Produção:**
• Diretores com mais de 10 anos de experiência
• Produtores executivos especializados
• Assistentes de direção qualificados
• Coordenadores de produção

**Equipe Técnica:**
• Diretores de fotografia premiados
• Operadores de câmera certificados
• Técnicos de som profissionais
• Especialistas em iluminação

**Pós-Produção:**
• Editores especializados em diferentes gêneros
• Coloristas com certificação DaVinci
• Motion designers e animadores
• Técnicos de áudio e mixagem

**Criação:**
• Roteiristas experientes
• Diretores de arte renomados
• Designers gráficos especializados
• Consultores criativos

**Diferenciais:**
• Formação contínua da equipe
• Equipamentos de última geração
• Metodologia própria de trabalho
• Atendimento personalizado

Investimos constantemente na capacitação da nossa equipe para entregar sempre o melhor resultado.`
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Enviar email usando EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || 'Novo contato do site',
        message: formData.message,
        to_email: 'panartprodutora@gmail.com'
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      
      setSubmitStatus('success');
      
      // Limpa o formulário após 3 segundos
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitStatus('idle');
      }, 3000);
      
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      setSubmitStatus('error');
      
      // Remove mensagem de erro após 5 segundos
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openPhotoGallery = (photoId: number) => {
    const photoIndex = photoGallery.findIndex(photo => photo.id === photoId);
    setCurrentPhotoIndex(photoIndex >= 0 ? photoIndex : 0);
    setExpandedPhoto(photoId);
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photoGallery.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photoGallery.length) % photoGallery.length);
  };

  const closePhotoGallery = () => {
    setExpandedPhoto(null);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Event listeners para navegação por teclado */}
      {expandedPhoto && (
        <div
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') prevPhoto();
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'Escape') closePhotoGallery();
          }}
          tabIndex={0}
          className="fixed inset-0 z-40"
        />
      )}
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-3">
                <img 
                  src="/LogoBranca;Semfundo.png" 
                  alt="Panart Produtora" 
                  className="h-10 w-auto"
                />
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                <button onClick={() => scrollToSection('home')} className="hover:text-yellow-400 transition-colors duration-300">Início</button>
                <button onClick={() => scrollToSection('portfolio')} className="hover:text-yellow-400 transition-colors duration-300">Portfólio</button>
                <button onClick={() => scrollToSection('about')} className="hover:text-yellow-400 transition-colors duration-300">Sobre</button>
                <button onClick={() => scrollToSection('services')} className="hover:text-yellow-400 transition-colors duration-300">Serviços</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-yellow-400 transition-colors duration-300">Contato</button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-yellow-400 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-b border-gray-800">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 hover:text-yellow-400 transition-colors">Início</button>
              <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left px-3 py-2 hover:text-yellow-400 transition-colors">Portfólio</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 hover:text-yellow-400 transition-colors">Sobre</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 hover:text-yellow-400 transition-colors">Serviços</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 hover:text-yellow-400 transition-colors">Contato</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('./Pato- Filme- Correnteza.png')`
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 className="hero-title text-5xl md:text-7xl mb-6 text-white">
            <span className="inline-block">Produtora </span>
            <span className="inline-block ml-4">Panart</span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Transformamos ideias em experiências audiovisuais únicas. 
            Produção cinematográfica de alta qualidade para marcas e histórias que importam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              onClick={() => scrollToSection('portfolio')}
              className="hero-buttons bg-yellow-400 text-black px-8 py-4 rounded-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
            >
              Ver Portfólio
            </a>
            <a 
              href="https://api.whatsapp.com/send/?phone=5522998092882&text=Ol%C3%A1%2C+estou+vindo+do+instagram+da+panart+&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-buttons border border-yellow-400 text-yellow-400 px-8 py-4 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Nosso Portfólio</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Conheça alguns dos nossos trabalhos mais recentes e descubra como criamos conteúdo que conecta e emociona.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <div 
                key={item.id} 
                className="group relative overflow-hidden rounded-xl bg-gray-800 cursor-pointer hover:scale-105 transition-all duration-300 ease-out"
                onMouseEnter={() => setHoveredVideo(item.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                {item.isVideo ? (
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={`https://vumbnail.com/${item.videoUrl?.split('/').pop()}.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <button
                        onClick={() => setExpandedVideo(item.id)}
                        className="bg-yellow-400 text-black p-4 rounded-full hover:bg-yellow-300 transition-all duration-300 transform hover:scale-125 shadow-lg hover:shadow-yellow-400/50"
                      >
                        <Play className="w-8 h-8" />
                      </button>
                    </div>
                  </div>
                ) : item.isPhoto ? (
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button
                        onClick={() => openPhotoGallery(item.id)}
                        className="bg-yellow-400 text-black p-4 rounded-full shadow-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-110"
                      >
                        <Maximize2 className="w-8 h-8" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="w-20 h-20 text-yellow-400 animate-pulse" />
                    </div>
                  </div>
                )}
                
              </div>
            ))}
          </div>

          {/* Modal de vídeo expandido */}
          {expandedVideo && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div 
                className="absolute inset-0 bg-black/90 backdrop-blur-md"
                onClick={() => setExpandedVideo(null)}
                onKeyDown={(e) => e.key === 'Escape' && setExpandedVideo(null)}
                tabIndex={0}
              />
              <div className="relative w-full max-w-6xl h-[80vh] bg-black rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 ease-out scale-100 animate-in zoom-in-95">
                <iframe
                  src={`https://player.vimeo.com/video/${portfolioItems.find(item => item.id === expandedVideo)?.videoUrl?.split('/').pop()}?autoplay=1&title=0&byline=0&portrait=0`}
                  className="w-full h-full rounded-2xl"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                  title={portfolioItems.find(item => item.id === expandedVideo)?.title}
                  loading="lazy"
                />
                <button
                  onClick={() => setExpandedVideo(null)}
                  className="absolute top-6 right-6 bg-red-500/90 backdrop-blur-sm text-white p-3 rounded-full hover:bg-red-600 transition-all duration-300 transform hover:scale-110 shadow-lg z-10"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
          )}

          {/* Modal de galeria fotográfica */}
          {expandedPhoto && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div 
                className="absolute inset-0 bg-black/95 backdrop-blur-md"
                onClick={closePhotoGallery}
              />
              <div className="relative w-full max-w-7xl h-[90vh] bg-black rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 ease-out scale-100 animate-in zoom-in-95">
                
                {/* Imagem principal */}
                <div className="relative w-full h-full flex items-center justify-center p-8">
                  <img
                    src={photoGallery[currentPhotoIndex].url}
                    alt={photoGallery[currentPhotoIndex].title}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                  
                  {/* Botões de navegação */}
                  <button
                    onClick={prevPhoto}
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-black/80 backdrop-blur-sm text-white p-4 rounded-full hover:bg-black transition-all duration-300 hover:scale-110"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <button
                    onClick={nextPhoto}
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-black/80 backdrop-blur-sm text-white p-4 rounded-full hover:bg-black transition-all duration-300 hover:scale-110"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Informações da foto */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8">
                  <div className="max-w-4xl mx-auto">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {photoGallery[currentPhotoIndex].title}
                    </h3>
                    <p className="text-gray-300 mb-4">
                      {photoGallery[currentPhotoIndex].description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 font-medium">
                        {currentPhotoIndex + 1} de {photoGallery.length}
                      </span>
                      
                      {/* Thumbnails de navegação */}
                      <div className="flex space-x-2 overflow-x-auto max-w-md">
                        {photoGallery.map((photo, index) => (
                          <button
                            key={photo.id}
                            onClick={() => setCurrentPhotoIndex(index)}
                            className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                              index === currentPhotoIndex 
                                ? 'border-yellow-400 scale-110' 
                                : 'border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            <img
                              src={photo.url}
                              alt={photo.title}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Botão de fechar */}
                <button
                  onClick={closePhotoGallery}
                  className="absolute top-6 right-6 bg-red-500/90 backdrop-blur-sm text-white p-3 rounded-full hover:bg-red-600 transition-all duration-300 transform hover:scale-110 shadow-lg z-10"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Indicadores de teclado */}
                <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
                  <span className="text-gray-400">Use ← → para navegar</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Sobre a Panart</h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Com mais de 10 anos de experiência no mercado audiovisual, a Panart nasceu da paixão por contar histórias através das lentes. Nossa equipe multidisciplinar combina criatividade, técnica e inovação para entregar projetos que superam expectativas.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Especializamo-nos em produção cinematográfica, comerciais publicitários, documentários e conteúdo digital. Cada projeto é uma nova oportunidade de criar algo único e memorável.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">300+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wide">Projetos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">100+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wide">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">15+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wide">Prêmios</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="/LOGO PANART PAINEL DE LED.png"
                  alt="Logo Panart em Painel de LED"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center">
                <Award className="w-12 h-12 text-black" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Nossos Serviços</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Oferecemos soluções completas em produção audiovisual, adaptadas às necessidades de cada cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-black p-8 rounded-xl border border-gray-800 hover:border-yellow-400 transition-colors duration-300 group cursor-pointer"
                onClick={() => setExpandedService(service.id)}
              >
                <div className="text-yellow-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 text-yellow-400 hover:text-yellow-300 transition-colors duration-300 font-medium flex items-center space-x-2">
                  <span>Saiba mais</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-8 md:p-12 text-black">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Pronto para criar algo incrível?
              </h3>
              <p className="text-lg mb-8 opacity-90">
                Entre em contato conosco e vamos discutir como podemos dar vida ao seu projeto audiovisual.
              </p>
              <a 
                href="https://api.whatsapp.com/send/?phone=5522998092882&text=Ol%C3%A1%2C+estou+vindo+do+instagram+da+panart+&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-yellow-400 px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
              >
                Solicitar Orçamento
              </a>
            </div>
          </div>
        </div>

        {/* Modal de serviço expandido */}
        {expandedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => setExpandedService(null)}
            />
            <div className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 ease-out scale-100 animate-in zoom-in-95">
              
              {/* Header do modal */}
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-black">
                      {services.find(service => service.id === expandedService)?.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-black">
                      {services.find(service => service.id === expandedService)?.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setExpandedService(null)}
                    className="bg-black/20 backdrop-blur-sm text-black p-2 rounded-full hover:bg-black/30 transition-all duration-300 transform hover:scale-110"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Conteúdo do modal */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)]">
                {/* Imagem do serviço */}
                <div className="mb-8">
                  <img
                    src={
                      expandedService === 1 
                        ? "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200"
                        : expandedService === 2
                        ? "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"
                        : "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    }
                    alt={services.find(service => service.id === expandedService)?.title}
                    className="w-full h-64 object-cover rounded-xl shadow-lg"
                    loading="lazy"
                  />
                </div>

                <div className="prose prose-invert max-w-none">
                  <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                    {services.find(service => service.id === expandedService)?.detailedDescription}
                  </div>
                </div>

                {/* Call to action */}
                <div className="mt-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
                  <h4 className="text-xl font-semibold text-yellow-400 mb-3">
                    Interessado neste serviço?
                  </h4>
                  <p className="text-gray-400 mb-4">
                    Entre em contato conosco para discutir seu projeto e receber um orçamento personalizado.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href={`https://api.whatsapp.com/send/?phone=5522998092882&text=Ol%C3%A1%2C+estou+interessado+no+servi%C3%A7o+de+${encodeURIComponent(services.find(service => service.id === expandedService)?.title || '')}&type=phone_number&app_absent=0`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-300 text-center"
                    >
                      Falar no WhatsApp
                    </a>
                    <a 
                      onClick={() => {
                        setExpandedService(null);
                        scrollToSection('contact');
                      }}
                      className="border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition-colors duration-300 text-center"
                    >
                      Enviar Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Entre em Contato</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Estamos aqui para transformar suas ideias em realidade. Fale conosco e vamos começar seu próximo projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Email</h3>
                    <p className="text-gray-400">Produtorapanart@gmail.com</p>
                    <p className="text-gray-400">Contatopanartoficial@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Telefone</h3>
                    <p className="text-gray-400">+55 (22) 9809-2882</p>
                    <p className="text-gray-400">+55 (22) 99723-6585</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-400 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Endereço</h3>
                    <p className="text-gray-400">Rua Teixeira de gouveia 1479</p>
                    <p className="text-gray-400">Macaé, RJ - 27910-110</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-12">
                <h3 className="text-lg font-semibold mb-6">Contato</h3>
                <div className="flex space-x-4">
                  <a href="https://www.instagram.com/panart.mp4/" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://vimeo.com/user245034470" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300">
                    <Vimeo className="w-6 h-6" />
                  </a>
                  <a href="https://l.instagram.com/?u=https%3A%2F%2Fwa.me%2F5522998092882%3Ftext%3DOl%25C3%25A1%252C%2Bestou%2Bvindo%2Bdo%2Binstagram%2Bda%2Bpanart%2B&e=AT2FSe3eJ6hl85Bwtkpf1o7cT2OvYylGRGgt40aRZhOFDDNnvkOONkjK9WU6Z2vVUL_qffAOGA3bZ-VFkyrmygm4I_R0kQ9kYrURo9tfQ3a5EQ8M" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300">
                    <Phone className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-900 p-8 rounded-xl">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Nome</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Assunto</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    placeholder="Assunto da mensagem"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Conte-nos sobre seu projeto..."
                  ></textarea>
                </div>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="bg-green-500/20 border border-green-500 text-green-400 px-4 py-3 rounded-lg">
                    ✅ Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
                    ❌ Erro ao enviar mensagem. Verifique sua conexão e tente novamente.
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-yellow-400 text-black py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
              
              {/* Informações adicionais */}
              <div className="mt-6 p-4 bg-gray-800 rounded-lg">
                <h4 className="text-sm font-semibold text-yellow-400 mb-2">📧 Envio Direto:</h4>
                <p className="text-xs text-gray-400">
                  Sua mensagem será enviada diretamente para nosso email: <span className="text-yellow-400">panartprodutora@gmail.com</span>
                  <br />Responderemos em até 24 horas úteis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <img 
                src="/LogoBranca;Semfundo.png" 
                alt="Panart Produtora Audiovisual" 
                className="h-12 w-auto"
                loading="lazy"
              />
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2024 Panart Produtora Audiovisual. Todos os direitos reservados. Criando experiências audiovisuais únicas.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
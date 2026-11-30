import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Droplet,
  Instagram,
  Link2,
  Menu,
  X,
  Coffee,
  MapPin,
  Award,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand, WhatsAppIcon } from "@/components/cafeistica-brand";
import {
  activeCatalog,
  activeCourses,
  catalog,
  catalogCategories,
  contactMessage,
  courses,
  formatBRL,
  whatsappUrl,
  type CatalogCategory,
} from "@/lib/cafeistica";
import workshopPhoto from "@/assets/coffee-workshop.jpg";
import educatorPhoto from "@/assets/coffee-educator.jpg";
import labPhoto from "@/assets/coffee-lab.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cafeística | Cursos de café, rotulagem e experiências" },
      {
        name: "description",
        content:
          "Aprenda café com quem vive o café. Cursos para baristas e coffee lovers, consultoria em rotulagem e experiências corporativas em São Paulo e pelo Brasil.",
      },
      { property: "og:title", content: "Cafeística | Aprenda café com quem vive o café" },
      {
        property: "og:description",
        content:
          "Educação em café com técnica e afeto: aulas presenciais e on-line, rotulagem de cafés e experiências para empresas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { label: "Cursos", id: "cursos" },
  { label: "Rotulagem", id: "rotulagem" },
  { label: "Empresas", id: "empresas" },
  { label: "Lab", id: "lab" },
  { label: "Contato", id: "contato" },
];

function Kicker({ children, orange = false }: { children: ReactNode; orange?: boolean }) {
  return (
    <p className={`kicker${orange ? " kicker-orange" : ""}`}>
      <Droplet aria-hidden="true" />
      {children}
    </p>
  );
}

function WhatsAppLink({
  children,
  message,
  variant = "brand",
  className = "",
}: {
  children: ReactNode;
  message: string;
  variant?: "brand" | "orange" | "lightOutline";
  className?: string;
}) {
  return (
    <Button variant={variant} asChild className={className}>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    </Button>
  );
}

function CourseCatalog() {
  const [category, setCategory] = useState<CatalogCategory>("rapidos");
  const items = activeCatalog(catalog).filter((item) => item.category === category);
  const current = catalogCategories.find((item) => item.id === category);

  return (
    <div className="catalog reveal" id="catalogo">
      <div className="catalog-head">
        <div>
          <span className="catalog-script">escolha o seu curso</span>
          <h3>Catálogo de cursos</h3>
        </div>
        <div className="catalog-tabs" role="tablist" aria-label="Categorias de cursos">
          {catalogCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === category}
              className={item.id === category ? "is-active" : ""}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {current && <p className="catalog-description">{current.description}</p>}
      <div className={`catalog-grid count-${items.length}`}>
        {items.map((item) => (
          <article key={item.id} className="catalog-card">
            <div className="catalog-photo">
              {item.photo ? (
                <img src={item.photo} alt={`Arte do curso ${item.name}`} loading="lazy" />
              ) : (
                <div className="catalog-photo-fallback">
                  <Coffee aria-hidden="true" />
                  <span>Cafeística Lab</span>
                </div>
              )}
            </div>
            <div className="catalog-body">
              <span className="catalog-level">{item.level}</span>
              <h4>{item.name}</h4>
              <p>{item.summary}</p>
              {item.highlights.length > 0 && (
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Check aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
              {(item.duration || item.date || item.vacancies !== null) && (
                <div className="catalog-meta">
                  {item.duration && <span>{item.duration}</span>}
                  {item.date && <span>{item.date}</span>}
                  {item.vacancies !== null && <span>Até {item.vacancies} alunos</span>}
                </div>
              )}
              <div className="catalog-foot">
                {item.price !== null && (
                  <div className="catalog-price">
                    {item.oldPrice !== null && <s>{formatBRL(item.oldPrice)}</s>}
                    <strong>{formatBRL(item.price)}</strong>
                    {item.priceNote && <small>{item.priceNote}</small>}
                  </div>
                )}
                <a
                  className="catalog-cta"
                  href={whatsappUrl(
                    `Olá, Cafeística! Tenho interesse no curso ${item.name}. Quais são as próximas turmas?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero me inscrever <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function CoffeePackage() {
  return (
    <div
      className="package-scene"
      aria-label="Pacote de café especial com rótulo e informações sensoriais"
    >
      <div className="coffee-package">
        <div className="package-seal" />
        <div className="package-label">
          <span className="package-kicker">CAFÉ ESPECIAL</span>
          <strong>Sua marca</strong>
          <div className="label-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="flavors">
            <span>chocolate</span>
            <span>caramelo</span>
            <span>frutas amarelas</span>
          </div>
        </div>
      </div>
      {["Informações obrigatórias", "Origem e processo", "Notas sensoriais"].map((text, index) => (
        <div className={`package-badge package-badge-${index + 1}`} key={text}>
          <span>
            <Check />
          </span>
          {text}
        </div>
      ))}
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  function sendContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = contactMessage({
      name: String(data.get("name") ?? "").trim(),
      city: String(data.get("city") ?? "").trim(),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a
            href="#inicio"
            className="brand-link"
            aria-label="Cafeística — início"
            onClick={() => setMenuOpen(false)}
          >
            <Brand />
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <WhatsAppLink
            className="header-contact"
            message="Olá, Cafeística! Quero saber mais sobre vocês."
          >
            Fale conosco <ArrowRight />
          </WhatsAppLink>
          <Button
            variant="menu"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Menu no celular">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ChevronRight />
              </a>
            ))}
            <WhatsAppLink message="Olá, Cafeística! Quero saber mais sobre vocês.">
              Fale conosco <ArrowRight />
            </WhatsAppLink>
          </nav>
        )}
      </header>
      <main>
        <section id="inicio" className="hero">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="handwritten hero-eyebrow">experiências educativas</p>
              <h1>
                Aprenda café com quem <span className="gradient-text">vive o café.</span>
              </h1>
              <p className="hero-description">
                Formação para baristas e coffee lovers, consultoria em rotulagem de cafés e
                experiências com café para empresas — presencial, on-line e pelo Brasil.
              </p>
              <div className="hero-actions">
                <Button variant="brand" asChild>
                  <a href="#cursos">
                    Ver cursos <ArrowRight />
                  </a>
                </Button>
                <WhatsAppLink
                  variant="lightOutline"
                  message="Olá, Cafeística! Gostaria de saber mais sobre cursos e serviços."
                >
                  Falar no WhatsApp <WhatsAppIcon />
                </WhatsAppLink>
              </div>
              <div className="credibility">
                <span>
                  <Award /> Certificada <strong>BSCA Academy</strong>
                </span>
                <span>
                  <span aria-hidden="true">🏆</span> Juíza de{" "}
                  <strong>campeonatos de barismo</strong>
                </span>
                <span>
                  <Users />
                  <strong>13 mil</strong> coffee lovers
                </span>
              </div>
            </div>
            <div className="hero-art">
              <Brand markOnly />
              <a className="hero-label hero-label-top" href="#rotulagem">
                <span className="icon-tile icon-orange">🏷️</span>
                <span>
                  <strong>Rótulos</strong>
                  <small>que vendem e informam</small>
                </span>
              </a>
              <a className="hero-label hero-label-bottom" href="#lab">
                <span className="icon-tile icon-pink">☕</span>
                <span>
                  <strong>Lab em SP</strong>
                  <small>aulas presenciais</small>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section id="cursos" className="courses-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <Kicker>Cursos</Kicker>
              <h2>
                Do primeiro espresso à<br className="desktop-break" />{" "}
                <span className="gradient-text">bancada profissional.</span>
              </h2>
              <p>Aulas práticas de café e barismo no formato que encaixa na sua rotina.</p>
            </div>
            <div className="course-grid">
              {activeCourses(courses).map((course) => (
                <a
                  key={course.id}
                  className="course-card reveal"
                  href={whatsappUrl(`Olá, Cafeística! Quero saber mais sobre ${course.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={`icon-tile icon-${course.tone}`}>{course.icon}</span>
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                  {(course.date || course.price !== null || course.vacancies !== null) && (
                    <div className="course-details">
                      {course.date && <span>{course.date}</span>}
                      {course.price !== null && (
                        <span>
                          {course.price.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                          })}
                        </span>
                      )}
                      {course.vacancies !== null && <span>{course.vacancies} vagas</span>}
                    </div>
                  )}
                  <span className="course-tag">
                    {course.tag}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
            <CourseCatalog />
            <div className="agenda reveal">
              <div>
                <h3>Agenda de cursos</h3>
                <p>Confira as próximas turmas e garanta sua vaga.</p>
              </div>
              <WhatsAppLink
                variant="orange"
                message="Olá, Cafeística! Quero conferir as próximas turmas e garantir minha vaga."
              >
                Ver próximas turmas <ArrowRight />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section id="rotulagem" className="label-section section-space">
          <div className="container two-column">
            <div className="reveal">
              <CoffeePackage />
            </div>
            <div className="label-copy reveal">
              <Kicker>Consultoria em rotulagem</Kicker>
              <h2>
                O rótulo é a primeira <span className="gradient-text">prova do seu café.</span>
              </h2>
              <p className="section-description">
                Ajudamos torrefações e marcas a criar rótulos corretos, claros e que valorizam o
                café que está dentro do pacote.
              </p>
              <ol className="label-benefits">
                {[
                  [
                    "Informações certas",
                    "O que precisa constar no rótulo, sem erro e sem excesso.",
                  ],
                  [
                    "A história do café",
                    "Origem, produtor, processo e torra comunicados com clareza.",
                  ],
                  ["Linguagem que vende", "Notas sensoriais e descrições que o cliente entende."],
                ].map(([title, text], index) => (
                  <li key={title}>
                    <span className="benefit-number">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <WhatsAppLink message="Olá, Cafeística! Quero revisar o rótulo do meu café.">
                Quero revisar meu rótulo <ArrowRight />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section id="empresas" className="companies-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <Kicker orange>Para empresas</Kicker>
              <h2>
                Café como <span className="handwritten text-orange">experiência</span>
                <br className="desktop-break" /> para o seu time e seus clientes.
              </h2>
              <p>
                Conteúdo, degustação e conversa boa sobre café, levados até a sua empresa ou evento.
              </p>
            </div>
            <div className="company-grid">
              <a
                className="company-card company-photo reveal"
                href={whatsappUrl("Olá, Cafeística! Quero uma experiência corporativa com café.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={workshopPhoto}
                  alt="Experiência de degustação e conversa sobre café em grupo"
                  width={1200}
                  height={800}
                  loading="lazy"
                />
                <div>
                  <span className="handwritten company-number">01</span>
                  <h3>Experiências corporativas com café</h3>
                  <p>Degustações e workshops para equipes, clientes e datas especiais.</p>
                  <ArrowRight className="company-arrow" />
                </div>
              </a>
              <a
                className="company-card reveal"
                href={whatsappUrl("Olá, Cafeística! Quero saber mais sobre palestras.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="handwritten company-number">02</span>
                <h3>Palestras</h3>
                <p>Sobre café, suas histórias e possibilidades. Conteúdo que inspira e aproxima.</p>
                <ArrowRight className="company-arrow" />
              </a>
              <a
                className="company-card reveal"
                href={whatsappUrl("Olá, Cafeística! Quero levar a Cafeística para um evento.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="handwritten company-number">03</span>
                <h3>Apresentação em eventos</h3>
                <p>O café no centro da conversa. Uma presença que conecta pessoas e marcas.</p>
                <ArrowRight className="company-arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="lab" className="about-section section-space">
          <div className="container two-column">
            <div className="about-photos reveal">
              <img
                className="educator-photo"
                src={educatorPhoto}
                alt="Educadora de café em um laboratório de barismo — foto ilustrativa"
                width={800}
                height={1008}
                loading="lazy"
              />
              <img
                className="lab-photo"
                src={labPhoto}
                alt="Laboratório de ensino de café com equipamentos profissionais — foto ilustrativa"
                width={1008}
                height={752}
                loading="lazy"
              />
              <span className="about-photo-tag">
                <Coffee /> técnica + afeto
              </span>
            </div>
            <div className="about-copy reveal">
              <p className="handwritten about-eyebrow">o que é a cafeística?</p>
              <h2>
                Educação em café com <span className="gradient-text">técnica e afeto.</span>
              </h2>
              <p className="section-description">
                Acreditamos que o café é um caminho para aprender, compartilhar e se conectar. Da
                primeira xícara à bancada profissional, cada experiência é feita com conhecimento,
                cuidado e paixão.
              </p>
              <p className="section-description">
                No Cafeística Lab, em São Paulo, on-line ou pelo Brasil, a gente transforma
                curiosidade em prática — e café em encontro.
              </p>
              <div className="about-stats">
                <div>
                  <strong className="gradient-text">13 mil</strong>
                  <span>seguidores no Instagram</span>
                </div>
                <div>
                  <strong className="gradient-text">BSCA</strong>
                  <span>Academy certificada</span>
                </div>
                <div>
                  <strong className="gradient-text">Juíza</strong>
                  <span>campeonatos de barismo</span>
                </div>
              </div>
              <a
                className="instagram-text"
                href="https://www.instagram.com/cafeistica/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram /> Acompanhe a @cafeistica <ArrowRight />
              </a>
            </div>
          </div>
        </section>

        <section id="comunidade" className="community-section">
          <div className="container community-inner reveal">
            <div>
              <p className="handwritten">comunidade</p>
              <h2>Cafeística em Gotas</h2>
              <p>
                Uma dose de café, conhecimento e boas conversas.
                <br /> Vem fazer parte da nossa comunidade.
              </p>
            </div>
            <WhatsAppLink
              variant="lightOutline"
              message="Olá, Cafeística! Quero participar da comunidade Cafeística em Gotas."
            >
              Quero participar <ArrowRight />
            </WhatsAppLink>
          </div>
        </section>

        <section id="contato" className="contact-section section-space">
          <div className="container two-column">
            <div className="contact-copy reveal">
              <Kicker>Contato</Kicker>
              <h2>
                Vamos conversar <span className="gradient-text">sobre café?</span>
              </h2>
              <p className="section-description">
                Conte o que você tem em mente. A gente encontra a melhor experiência para você.
              </p>
              <div className="contact-links">
                <a
                  href="https://www.instagram.com/cafeistica/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">
                    <Instagram />
                  </span>
                  <span>
                    <small>Instagram</small>
                    <strong>@cafeistica</strong>
                  </span>
                  <ArrowRight />
                </a>
                <a href="https://linktr.ee/cafeistica" target="_blank" rel="noopener noreferrer">
                  <span className="contact-icon">
                    <Link2 />
                  </span>
                  <span>
                    <small>Todos os nossos links</small>
                    <strong>linktr.ee/cafeistica</strong>
                  </span>
                  <ArrowRight />
                </a>
                <a
                  href={whatsappUrl("Olá, Cafeística! Vamos conversar sobre café?")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-icon">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <small>WhatsApp</small>
                    <strong>+55 11 99877-2919</strong>
                  </span>
                  <ArrowRight />
                </a>
              </div>
              <p className="location">
                <MapPin /> São Paulo · SP — e pelo Brasil
              </p>
            </div>
            <form className="contact-form reveal" onSubmit={sendContact}>
              <div className="form-row">
                <label htmlFor="name">
                  Seu nome
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    required
                    maxLength={100}
                  />
                </label>
                <label htmlFor="city">
                  Sua cidade
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Cidade / UF"
                    required
                    maxLength={100}
                  />
                </label>
              </div>
              <label htmlFor="interest">
                Tenho interesse em
                <select id="interest" name="interest" required defaultValue="">
                  <option value="" disabled>
                    Selecione uma opção
                  </option>
                  <option>Cursos</option>
                  <option>Rotulagem</option>
                  <option>Empresas</option>
                  <option>Outro</option>
                </select>
              </label>
              <label htmlFor="message">
                Sua mensagem
                <textarea
                  id="message"
                  name="message"
                  placeholder="Conta um pouco sobre o que você procura…"
                  rows={5}
                  required
                  maxLength={2000}
                />
              </label>
              <Button variant="brand" type="submit">
                Enviar pelo WhatsApp <WhatsAppIcon />
              </Button>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#inicio" aria-label="Cafeística — início">
                <Brand />
              </a>
              <p>
                Educação em café com técnica e afeto.
                <br />
                Uma boa xícara começa com uma boa história.
              </p>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
            <div className="footer-column">
              <h3>Vamos conversar</h3>
              <a
                href="https://www.instagram.com/cafeistica/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @cafeistica
              </a>
              <a href={whatsappUrl("Olá, Cafeística!")} target="_blank" rel="noopener noreferrer">
                +55 11 99877-2919
              </a>
              <a href="https://linktr.ee/cafeistica" target="_blank" rel="noopener noreferrer">
                linktr.ee/cafeistica
              </a>
              <span>São Paulo · SP</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Cafeística. Todos os direitos reservados.</span>
            <span>
              Site por <strong>LYDE</strong>
            </span>
          </div>
        </div>
      </footer>
      <Button variant="whatsapp" size="icon" asChild>
        <a
          href={whatsappUrl("Olá, Cafeística! Vamos conversar sobre café?")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Cafeística no WhatsApp"
          title="Falar no WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </Button>
    </>
  );
}

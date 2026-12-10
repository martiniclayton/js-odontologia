// Home — JS Odontologia (Unidade II · Balneário São Francisco)
// Site real da Dra. Jéssica Soares, construído a partir do modelo estático
// validado (v7.3) em ~/workspace/modelo-js-odontologia/template.html.
// Textos literais do site dela e do Google; nada inventado: sem preços,
// e-mail, horários, formação/anos de experiência ou convênios. O que não foi
// encontrado segue "a confirmar com a clínica" ou fora do site.
// Descrições dos tratamentos 2, 4, 5, 6, 7 e 8 são rascunhos a validar com a
// clínica (itens 1 e 3 são paráfrases do site dela).
// Fotos dos 8 tratamentos são GERADAS (ilustrativas, 4:3) — não apresentadas
// como fotos reais da clínica. Fotos dos 3 cards principais e o vídeo do
// sub-hero foram enviados pelo Clayton — procedência a confirmar com a clínica.
import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => {
    const title =
      "Dra. Jéssica Soares — Implantodontista e Clínica Geral no Balneário São Francisco, São Paulo/SP";
    const description =
      "Dra. Jéssica Soares — Implantodontista e Clínica Geral no Balneário São Francisco, zona sul de São Paulo - SP. Implantes, Enxerto Ósseo, Próteses Dentárias, Clínica Geral, Ortodontia Fixa, Alinhadores Invisíveis, Facetas em Resina e Tratamento de Canal.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  staticData: {
    importedDocument: { html: { lang: "pt-BR" }, body: {} },
  },
  component: Index,
});

/* ---------------- Constantes ---------------- */

const WA =
  "https://wa.me/5511956021384?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20agendar%20uma%20consulta%20na%20Unidade%20II%20-%20Balne%C3%A1rio%20S%C3%A3o%20Francisco";
const WA_UNIDADE_I = "https://wa.me/5511930131332";
const INSTAGRAM = "https://www.instagram.com/js.clinicaodontologica/";
const FACEBOOK = "https://www.facebook.com/jsclinicaodontologicadiadema";
const MAPS_DIRECTIONS = "https://maps.app.goo.gl/qL3n7U4N4GqgGpRr8";
const MAPS_SEARCH =
  "https://www.google.com/maps/search/?api=1&query=Av.+das+Garoupas,+47+-+Balne%C3%A1rio+S%C3%A3o+Francisco,+S%C3%A3o+Paulo+-+SP,+04473-100";
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.3515365634057!2d-46.64791770000001!3d-23.6991373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce45a3e446d51f%3A0x34f73c86c908d114!2sJS%20Cl%C3%ADnica%20Odontol%C3%B3gica%20II!5e0!3m2!1spt-BR!2sbr!4v1778517496302!5m2!1spt-BR!2sbr";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Localização", href: "#localizacao" },
];

const MARQUEE_TREATMENTS = [
  "Implantes",
  "Enxerto Ósseo",
  "Próteses Dentárias",
  "Ortodontia Fixa",
  "Clínico Geral",
  "Alinhadores Invisíveis",
  "Facetas em Resina",
  "Tratamento de Canal",
];

const TRUST_ITEMS = [
  { label: "Registro profissional", value: "CRO-SP 144552" },
  { label: "Opiniões reais de pacientes", value: "Avaliações 5 estrelas no Google" },
  { label: "Resultados com autorização", value: "6 casos reais de antes e depois" },
  { label: "Fonte: Perfil de Empresa do Google", value: "95% de pacientes satisfeitos" },
];

type IntroCard = {
  image: string;
  alt: string;
  title: { text: string; big?: boolean }[];
  sub: string;
  text: string;
};

const INTRO_CARDS: IntroCard[] = [
  {
    image: "/images/intro-implantodontia.jpg",
    alt: "Procedimento odontológico em close, com isolamento absoluto",
    title: [{ text: "implantodontia" }],
    sub: "Função, estética e confiança",
    text: "Especialista em Implantodontia, Reabilitação Oral e Prótese Dentária, oferecendo tratamentos completos e personalizados para devolver função, estética e confiança ao seu sorriso.",
  },
  {
    image: "/images/intro-reabilitacao-oral.jpg",
    alt: "Paciente sorrindo durante atendimento odontológico",
    title: [{ text: "reabilitação" }, { text: "oral", big: true }],
    sub: "Estética e funcionalidade",
    text: "Na reabilitação oral, meu foco é restaurar de forma integral a saúde bucal, unindo estética e funcionalidade para transformar sorrisos e melhorar a qualidade de vida.",
  },
  {
    image: "/images/intro-protese-dentaria.jpg",
    alt: "Modelo de prótese dentária superior segurado com luvas",
    title: [{ text: "prótese" }, { text: "dentária", big: true }],
    sub: "Naturalidade, harmonia e conforto",
    text: "Como protesista, desenvolvo soluções em próteses dentárias que proporcionam naturalidade, harmonia e conforto, devolvendo a segurança para sorrir, falar e se alimentar.",
  },
];

const SPECIALIST_CHECKS = [
  "Atendimento Humanizado",
  "Tratamentos qualificados",
  "Qualidade de vida",
  "Saúde bucal",
];

type Treatment = { num: string; name: string; image: string; alt: string; desc: string };

const TREATMENTS: Treatment[] = [
  {
    num: "01",
    name: "Implantes",
    image: "/images/tratamentos/implantes.jpg",
    alt: "Ilustração de implante dentário",
    desc: "Devolve função, estética e confiança ao sorriso.",
  },
  {
    num: "02",
    name: "Enxerto Ósseo",
    image: "/images/tratamentos/enxerto-osseo.jpg",
    alt: "Ilustração de enxerto ósseo",
    desc: "Prepara a base óssea para receber o implante com segurança.",
  },
  {
    num: "03",
    name: "Próteses Dentárias",
    image: "/images/tratamentos/proteses.jpg",
    alt: "Ilustração de prótese dentária",
    desc: "Naturalidade, harmonia e conforto para sorrir, falar e se alimentar.",
  },
  {
    num: "04",
    name: "Ortodontia Fixa",
    image: "/images/tratamentos/ortodontia-fixa.jpg",
    alt: "Ilustração de ortodontia fixa",
    desc: "Alinha os dentes e corrige a mordida com aparelho fixo.",
  },
  {
    num: "05",
    name: "Clínico Geral",
    image: "/images/tratamentos/clinico-geral.jpg",
    alt: "Ilustração de atendimento clínico geral",
    desc: "Cuidados preventivos e tratamentos de rotina para a saúde bucal.",
  },
  {
    num: "06",
    name: "Alinhadores Invisíveis (Invisalign)",
    image: "/images/tratamentos/alinhadores.jpg",
    alt: "Ilustração de alinhador invisível",
    desc: "Alinhamento discreto e removível, sem aparelho fixo.",
  },
  {
    num: "07",
    name: "Facetas em Resina",
    image: "/images/tratamentos/facetas.jpg",
    alt: "Ilustração de faceta em resina",
    desc: "Corrige a forma e a cor dos dentes com naturalidade.",
  },
  {
    num: "08",
    name: "Tratamento de Canal",
    image: "/images/tratamentos/canal.jpg",
    alt: "Ilustração de tratamento de canal",
    desc: "Trata o interior do dente para aliviar a dor e preservá-lo.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Avaliação individualizada",
    text: "Primeira consulta para conhecer seu caso, ouvir suas queixas e avaliar sua saúde bucal.",
  },
  {
    num: "02",
    title: "Planejamento personalizado",
    text: "Plano de tratamento desenhado para o seu caso, com as etapas e os cuidados explicados.",
  },
  {
    num: "03",
    title: "Tratamento e acompanhamento",
    text: "Execução do plano com acompanhamento próximo em cada etapa.",
  },
];

type Testimonial = { initials: string; name: string; text: string };

const TESTIMONIALS: Testimonial[] = [
  {
    initials: "AO",
    name: "Alini Oliveira Franco",
    text: "Minha família e eu começamos a ser atendidos pela Dra Jéssica esse ano e foi uma das melhores experiências, o trabalho dela é incrível, atendimento impecável, ambiente limpo e organizado, ela é super atenciosa com todos os detalhes e sempre preocupada com o nosso bem estar durante e após os procedimentos. A recepção também sempre nos atende com muito carinho e atenção. Super recomendo!!",
  },
  {
    initials: "BA",
    name: "Beatriz Albuquerque",
    text: "Minha experiência foi maravilhosa, tirei meus 3 sisos com a Dra Jéssica, estava tão nervosa quando fui na primeira consulta, mas ela me passou total confiança, ela é super calma, explica tudo muito bem e é muito gentil. Durante a cirurgia me senti super segura e tranquila. O pós também foi ótimo, ela acompanha todo o processo com muito carinho. Recomendo de olhos fechados!",
  },
  {
    initials: "AV",
    name: "Aline Veloso",
    text: "Meus parabéns para a doutora Jéssica Oliveira, ótima profissional, Deus abençoe grandemente sua vida. Super recomendo.",
  },
  {
    initials: "PC",
    name: "Patrick Costa De Oliveira",
    text: "Fiz a Retirada dos sisos ontem com a Dra Jéssica, fui muito bem atendido antes durante e após, não tive dor nem complicações, a cirurgia foi rápida e tranquila, me senti seguro do começo ao fim. Recomendo demais o trabalho dela!",
  },
  {
    initials: "FC",
    name: "Flávia Aline Gomes Coimbra",
    text: "Dra. Jéssica é uma profissional incrível e extremamente justa. Tive a oportunidade de conhecê-la por indicação, sem ter nenhum convênio. Foi tão cuidadosa e generosa que parcelou meu tratamento em 10x. Eu já havia passado por uma experiência terrível em outra clínica e com ela, me senti respeitada e acolhida.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Como agendo uma consulta?",
    a: "Pelo WhatsApp (11) 95602-1384. É só tocar em “Agende sua consulta” que a conversa já abre com a mensagem pronta.",
  },
  {
    q: "Onde fica a clínica?",
    a: "Av. das Garoupas, 47 - Andar 2 - Balneário São Francisco, São Paulo - SP, CEP 04473-100. Veja o mapa na seção de localização.",
  },
  {
    q: "Quais tratamentos a Dra. Jéssica realiza?",
    a: "Implantes, Enxerto Ósseo, Próteses Dentárias, Ortodontia Fixa, Clínico Geral, Alinhadores Invisíveis (Invisalign), Facetas em Resina e Tratamento de Canal.",
  },
  {
    q: "Quanto custa um tratamento?",
    a: "Os valores dependem da avaliação individualizada de cada caso. Agende uma avaliação pelo WhatsApp para receber o planejamento e os valores.",
  },
  {
    q: "Os resultados do antes e depois são de pacientes reais?",
    a: "Sim. São imagens de pacientes reais, publicadas com autorização. Os resultados podem variar de pessoa para pessoa.",
  },
  {
    q: "A Dra. Jéssica atende em outra unidade?",
    a: "Sim, também atendemos na Unidade I - Diadema (SP), na Av. Fábio Eduardo Ramos Esquivel, 489 - Sala 04 - Centro, Diadema - SP, WhatsApp (11) 93013-1332.",
  },
];

const SPEC_CHIPS = [
  "Protesista",
  "Reabilitação Oral",
  "Odontologia Estética",
  "Harmonização Facial",
  "Cirurgia Oral Menor",
];

const FOOTER_NAV = [
  { label: "Início", href: "#inicio" },
  { label: "A especialista", href: "#especialista" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Dra. Jéssica", href: "#dra-jessica" },
  { label: "Localização", href: "#localizacao" },
];

/* ---------------- Utilidades de estilo ---------------- */

const CONTAINER = "mx-auto max-w-[1400px] px-6 lg:px-12";
const SECTION_PAD = "py-16 lg:py-24";
const EYEBROW =
  "mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-js-blue-deep";
const H2 =
  "font-display text-[1.45rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink lg:text-[1.95rem]";
const LEAD = "text-base leading-[1.65] text-js-muted";
const BTN_DARK =
  "group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-[13px] text-sm font-semibold text-white transition-colors hover:bg-js-blue-deep";
const BTN_OUTLINE =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-border bg-transparent px-6 py-[13px] text-sm font-semibold text-ink transition-colors hover:border-js-blue hover:text-js-blue-deep";
const ARROW =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1";

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={EYEBROW}>{children}</p>;
}

function Stars() {
  return (
    <div className="mb-[18px] flex gap-[3px]" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-[17px] fill-js-blue" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
        </svg>
      ))}
    </div>
  );
}

/* ---------------- Navbar ---------------- */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] border-b bg-cream/90 backdrop-blur-[14px] transition-[box-shadow,border-color] duration-300 ${
        scrolled ? "border-border shadow-[0_1px_0_rgba(0,0,0,0.02)]" : "border-transparent"
      }`}
    >
      <div className={`${CONTAINER} flex h-[76px] items-center justify-between gap-6`}>
        <a
          href="#inicio"
          className="font-display text-[1.125rem] font-bold tracking-[-0.02em] text-ink no-underline"
        >
          Jéssica <span className="text-js-blue-deep">Soares</span>
        </a>
        <nav aria-label="Navegação principal">
          <ul className="hidden gap-7 min-[1280px]:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.9rem] font-medium text-js-muted no-underline transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={WA} target="_blank" rel="noopener" className={`${BTN_DARK} hidden px-[22px] py-[11px] min-[1280px]:inline-flex`}>
          Agendar consulta
        </a>
        <button
          type="button"
          className="flex cursor-pointer flex-col gap-[5px] border-0 bg-transparent p-2 min-[1280px]:hidden"
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="mobileMenu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-[2px] w-6 bg-ink" />
          <span className="block h-[2px] w-6 bg-ink" />
          <span className="block h-[2px] w-6 bg-ink" />
        </button>
      </div>
      {open && (
        <div id="mobileMenu" className="border-b border-border bg-white px-6 pb-6 pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-js-blue-wash py-[13px] text-[0.9375rem] font-medium text-js-text no-underline"
            >
              {link.label}
            </a>
          ))}
          <a href={WA} target="_blank" rel="noopener" className={`${BTN_DARK} mt-5 w-full`}>
            Agendar consulta
          </a>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero (Mara Vesper) + marquee ---------------- */

function Hero() {
  return (
    <section id="inicio" className="relative scroll-mt-24 overflow-hidden bg-cream pb-[120px] pt-[88px] lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pb-[136px] lg:pt-[168px]">
      <div
        className="pointer-events-none absolute bottom-[-4%] right-[-2%] z-0 select-none whitespace-nowrap font-display text-[clamp(9rem,26vw,22rem)] font-bold leading-[0.8] tracking-[-0.04em] text-ink/[0.05]"
        aria-hidden="true"
      >
        Sorriso
      </div>
      <div className={`${CONTAINER} relative z-[1] w-full`}>
        <div className="grid items-center gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <p className={`${EYEBROW} mb-3 lg:mb-5`}>
              Implantodontia · Balneário São Francisco — SP
            </p>
            <h1 className="font-display text-[clamp(2.9rem,6.5vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">
              Dra. Jéssica
              <br />
              Soares
            </h1>
            <p className="mt-5 text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-ink lg:mt-7">
              Implantodontista + Clínica Geral
            </p>
            <p className="mt-4 max-w-[520px] text-base leading-[1.65] text-js-muted lg:mt-5">
              Especialista em devolver mais do que dentes: autoestima e qualidade de vida.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5 lg:mt-7">
              <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
                Agende sua consulta <span className={ARROW}>→</span>
              </a>
              <a href="#tratamentos" className={BTN_OUTLINE}>
                Ver tratamentos
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-7 lg:mt-8">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-ink no-underline hover:text-js-blue-deep"
              >
                Instagram <span className="font-normal">↗</span>
              </a>
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-ink no-underline hover:text-js-blue-deep"
              >
                Facebook <span className="font-normal">↗</span>
              </a>
            </div>
          </div>
          <div className="relative max-lg:order-first">
            <img
              src="/images/hero.jpg"
              alt="Dra. Jéssica Soares, implantodontista, em seu consultório odontológico no Balneário São Francisco, zona sul de São Paulo - SP"
              className="aspect-[4/5] w-full rounded-[32px] object-cover object-[center_20%] shadow-[0_24px_60px_rgba(28,40,48,0.14)] lg:aspect-[4/4.6]"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink shadow-[0_8px_24px_rgba(28,40,48,0.12)]">
              Agenda aberta
            </span>
            <span className="absolute bottom-5 right-[22px] rounded-full bg-ink/55 px-3.5 py-2 font-display text-[1.125rem] font-bold tracking-[-0.02em] text-white backdrop-blur-md [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]">
              JS
            </span>
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-[84px] left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-js-muted"
        aria-hidden="true"
      >
        Scroll
        <span className="h-9 w-px bg-js-muted/50" />
      </div>
      <div className="absolute inset-x-0 bottom-0 z-[2] overflow-hidden border-t border-ink/10 py-[18px]" aria-label="Tratamentos oferecidos">
        <div className="hero-marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
              {MARQUEE_TREATMENTS.map((item) => (
                <span key={item} className="flex items-center">
                  <span className="whitespace-nowrap text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink">
                    {item}
                  </span>
                  <span className="mx-5 text-js-blue-deep" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Sub-hero: vídeo Implantodontia ---------------- */

function SubHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      setPaused(true);
    }
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <section id="implantodontia" className="scroll-mt-24 bg-white p-0">
      <div className="relative">
        <video
          ref={videoRef}
          className="block h-[60svh] min-h-[340px] w-full object-cover lg:h-[76svh] lg:min-h-[520px]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/poster-implante.jpg"
          aria-label="Animação de um implante dentário se montando: coroa, pilar e parafuso sobre fundo claro"
        >
          <source src="/media/implante.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-6 right-6 z-[3] flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-ink/55 font-sans text-[0.8125rem] text-white backdrop-blur-sm hover:bg-ink/80"
          aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}
          aria-pressed={paused}
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
      <div className={CONTAINER}>
        <div data-reveal className={`${SECTION_PAD} mx-auto mb-0 max-w-[720px] text-center`}>
          <h2 className={H2}>Implantes que devolvem função, estética e confiança ao seu sorriso</h2>
          <p className={`${LEAD} mx-auto mt-5 max-w-[640px]`}>
            Especialista em Implantodontia, Reabilitação Oral e Prótese Dentária, a Dra. Jéssica
            Soares oferece tratamentos completos e personalizados para cada paciente.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Faixa de confiança ---------------- */

function TrustStrip() {
  return (
    <div className="border-b border-ink/[0.08] bg-cream py-8">
      <div className={CONTAINER}>
        <ul className="grid list-none gap-5 text-center min-[900px]:grid-cols-4 min-[900px]:gap-8 min-[900px]:text-left">
          {TRUST_ITEMS.map((item) => (
            <li key={item.label}>
              <span className="mb-1.5 block text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-js-muted">
                {item.label}
              </span>
              <strong className="block font-display text-[1.0625rem] font-semibold text-ink">
                {item.value}
              </strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- 3 cards principais (estilo Kamila) ---------------- */

function IntroCards() {
  return (
    <section className="bg-white pb-16 lg:pb-24">
      <div className={CONTAINER}>
        <div className="grid gap-5 min-[900px]:grid-cols-3">
          {INTRO_CARDS.map((card) => (
            <article
              key={card.sub}
              data-reveal
              className="relative aspect-[3/4] overflow-hidden rounded-[20px] [container-type:inline-size]"
            >
              <div className="absolute inset-0">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="size-full object-cover object-center"
                />
              </div>
              <div
                className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(28,40,48,0.55)_0%,rgba(28,40,48,0.28)_22%,rgba(28,40,48,0)_40%)]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,40,48,0.96)_0%,rgba(28,40,48,0.9)_20%,rgba(28,40,48,0.55)_34%,rgba(28,40,48,0.15)_46%,rgba(28,40,48,0)_58%)]"
                aria-hidden="true"
              />
              <span
                className="absolute right-[22px] top-[22px] z-[2] rounded-full bg-ink/55 px-3 py-[7px] font-display text-[0.9375rem] font-bold tracking-[-0.02em] text-white backdrop-blur-md [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]"
                aria-hidden="true"
              >
                JS
              </span>
              <div className="absolute inset-x-0 top-0 z-[1] pb-0 pl-6 pr-16 pt-[26px]">
                <h3 className="font-display text-[clamp(1.35rem,8.5cqw,2.375rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-white [text-shadow:0_2px_16px_rgba(28,40,48,0.35)]">
                  {card.title.map((part) => (
                    <span key={part.text} className={`block ${part.big ? "text-[1.35em]" : ""}`}>
                      {part.text}
                    </span>
                  ))}
                </h3>
                <p className="mt-3.5 text-[2.6cqw] font-semibold uppercase leading-[1.8] tracking-[0.1em] text-white/90 [text-shadow:0_1px_10px_rgba(28,40,48,0.35)] lg:whitespace-nowrap">
                  {card.sub}
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-[1] flex flex-col items-start px-7 pb-6 pt-7">
                <p className="mb-[18px] text-[0.9375rem] leading-[1.55] text-white/90">{card.text}</p>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink no-underline transition-colors hover:bg-js-blue-wash"
                >
                  Agende sua consulta <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Especialista ---------------- */

function Specialist() {
  return (
    <section id="especialista" className={`${SECTION_PAD} scroll-mt-24 bg-white`}>
      <div className={CONTAINER}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <img
              src="/images/cadeira.jpg"
              alt="Dra. Jéssica Soares sentada ao lado da cadeira odontológica"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2px] object-cover"
            />
          </div>
          <div data-reveal>
            <Eyebrow>Experiência e Dedicação</Eyebrow>
            <h2 className={`${H2} mb-6`}>Especialista em Implantodontia e Clínica Geral</h2>
            <p className={`${LEAD} mb-4`}>
              Dra. Jéssica Soares é reconhecida por sua atuação clínica e pelo domínio em
              Implantes, Enxerto Ósseo, Reabilitação Oral e Prótese Dentária, além de sua
              experiência em Odontologia Estética e Harmonização Facial. Seu compromisso é
              oferecer um atendimento humanizado e qualificado, com foco em segurança,
              naturalidade e resultados duradouros para cada paciente.
            </p>
            <ul className="my-8 list-none">
              {SPECIALIST_CHECKS.map((item) => (
                <li
                  key={item}
                  className="relative border-t border-border py-3 pl-9 font-medium last:border-b"
                >
                  <span className="absolute left-0 top-[17px] flex size-5 items-center justify-center rounded-full bg-js-blue-wash">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#5f7a88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-3"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={WA}
              target="_blank"
              rel="noopener"
              className="font-semibold text-ink underline underline-offset-4 hover:text-js-blue-deep"
            >
              Agende a sua consulta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tratamentos ---------------- */

function Treatments() {
  return (
    <section id="tratamentos" className={`${SECTION_PAD} scroll-mt-24 bg-cream`}>
      <div className={CONTAINER}>
        <div data-reveal className="mb-12 grid gap-6 lg:grid-cols-[7fr_4fr] lg:items-end lg:gap-10">
          <div>
            <Eyebrow>Tratamentos</Eyebrow>
            <h2 className={H2}>Conheça nossos Tratamentos</h2>
          </div>
          <p className={`${LEAD} lg:ml-auto`}>
            Do implante ao canal — oito tratamentos para cuidar do seu sorriso. Agende sua
            avaliação pelo WhatsApp.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.map((t) => (
            <article
              key={t.num}
              className="flex flex-col rounded-[2px] border border-border bg-white transition-[border-color,box-shadow] duration-200 hover:border-js-blue-soft hover:shadow-[0_12px_40px_rgba(28,40,48,0.06)]"
            >
              <img
                src={t.image}
                alt={t.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col px-7 py-8">
                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-js-muted">
                  {t.num}
                </span>
                <h3 className="mb-2 mt-5 font-display text-[1.125rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                  {t.name}
                </h3>
                <p className="min-h-[2.9em] flex-1 text-sm leading-[1.6] text-js-muted">{t.desc}</p>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 self-start border-b border-js-blue-soft pb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink no-underline transition-colors hover:text-js-blue-deep"
                >
                  Agende sua consulta
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Antes e depois ---------------- */

function BeforeAfter() {
  return (
    <section id="resultados" className={`${SECTION_PAD} scroll-mt-24 bg-white`}>
      <div className={CONTAINER}>
        <div data-reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <Eyebrow>Resultados reais</Eyebrow>
          <h2 className={H2}>Veja o antes e depois</h2>
          <p className={`${LEAD} mx-auto mt-5 max-w-[640px]`}>Casos reais de pacientes da clínica.</p>
        </div>
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <figure
              key={n}
              data-reveal
              className="relative overflow-hidden rounded-[2px] border border-border"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={`/images/caso${n}.jpg`}
                  alt={`Antes e depois de tratamento odontológico realizado pela Dra. Jéssica Soares — caso ${n}`}
                  loading="lazy"
                  className="size-full object-cover object-center"
                />
              </div>
              <span className="absolute left-3.5 top-3.5 rounded-full bg-ink/55 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                Antes
              </span>
              <span className="absolute right-3.5 top-3.5 rounded-full bg-ink/55 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                Depois
              </span>
              <p className="absolute bottom-3.5 left-3.5 m-0 rounded-full bg-ink/[0.65] px-3.5 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                Caso {n}
              </p>
            </figure>
          ))}
        </div>
        <p data-reveal className="mx-auto mt-12 max-w-[640px] text-center text-sm text-js-muted">
          Imagens de pacientes reais, publicadas com autorização. Os resultados podem variar de
          pessoa para pessoa.
        </p>
        <p className="mt-8 text-center">
          <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
            Agendar avaliação <span className={ARROW}>→</span>
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------------- Como funciona ---------------- */

function HowItWorks() {
  return (
    <section id="como-funciona" className={`${SECTION_PAD} scroll-mt-24 bg-cream`}>
      <div className={CONTAINER}>
        <div data-reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className={H2}>Como funciona o atendimento</h2>
          <p className={`${LEAD} mx-auto mt-5 max-w-[640px]`}>
            Três passos simples até o seu tratamento.
          </p>
        </div>
        <div className="grid gap-5 min-[900px]:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.num} data-reveal className="border-t-2 border-js-blue-soft px-1 pt-7">
              <span className="font-display text-[1.75rem] font-bold leading-none tracking-[-0.02em] text-js-blue">
                {step.num}
              </span>
              <h3 className="mb-2.5 mt-4 font-display text-[1.125rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="text-sm text-js-muted">{step.text}</p>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-12 text-center">
          <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
            Agende sua consulta <span className={ARROW}>→</span>
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------------- Você merece o melhor atendimento ---------------- */

function WorthIt() {
  return (
    <section id="atendimento" className={`${SECTION_PAD} scroll-mt-24 bg-white`}>
      <div className={CONTAINER}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <Eyebrow>Você merece o melhor atendimento</Eyebrow>
            <h2 className={`${H2} mb-6`}>Você merece o melhor atendimento</h2>
            <p className={`${LEAD} mb-4`}>
              A busca por um sorriso saudável e bonito começa com o apoio de uma profissional
              dedicada à saúde bucal e ao bem-estar de cada paciente.
            </p>
            <div className="my-9 flex gap-14">
              <div>
                <div className="font-display text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-ink">
                  95%
                </div>
                <div className="mt-2 text-sm text-js-muted">Pacientes satisfeitos</div>
              </div>
              <div>
                <div className="font-display text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-ink">
                  99%
                </div>
                <div className="mt-2 text-sm text-js-muted">Recomendam os nossos serviços</div>
              </div>
            </div>
            <p className="mb-8 text-[0.8125rem] text-js-muted">Fonte: Perfil de Empresa do Google</p>
            <p className={`${LEAD} mb-8`}>
              Agende agora mesmo a sua consulta e conheça nosso atendimento de excelência.
            </p>
            <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
              Agende sua consulta <span className={ARROW}>→</span>
            </a>
          </div>
          <div data-reveal className="grid grid-cols-2 gap-5">
            <img
              src="/images/consultorio.jpg"
              alt="Consultório odontológico da Dra. Jéssica Soares"
              loading="lazy"
              className="mt-10 aspect-[4/5] w-full rounded-[2px] object-cover"
            />
            <img
              src="/images/retrato.jpg"
              alt="Retrato da dentista Dra. Jéssica Soares"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Depoimentos ---------------- */

function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);

  const step = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 1;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return card.offsetWidth + gap;
  };

  const update = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const perView = Math.max(1, Math.round(track.clientWidth / (card.offsetWidth + gap)));
    const total = Math.max(1, track.children.length - perView + 1);
    setPages(total);
    setActive((prev) => Math.min(total - 1, Math.round(track.scrollLeft / step())));
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(pages - 1, i));
    track.scrollTo({ left: next * step(), behavior: "smooth" });
  };

  const arrowCls =
    "absolute top-[38%] z-10 hidden size-11 items-center justify-center rounded-full border border-border bg-white/90 text-ink shadow-[0_4px_16px_rgba(28,40,48,0.08)] transition-[border-color,color,opacity] duration-200 hover:border-js-blue hover:text-js-blue-deep disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <section id="depoimentos" className={`${SECTION_PAD} scroll-mt-24 bg-cream`}>
      <div className={CONTAINER}>
        <div data-reveal className="mb-14 max-w-[720px]">
          <Eyebrow>Opinião</Eyebrow>
          <h2 className={H2}>Saiba o que nossos pacientes dizem de nós</h2>
          <p className={`${LEAD} mt-5 max-w-[640px]`}>
            Confira as opiniões reais de pacientes realizadas no Perfil Profissional da Dra.
            Jéssica Soares no Google.
          </p>
        </div>
        <div className="relative">
          <button
            type="button"
            className={`${arrowCls} -left-[22px]`}
            aria-label="Depoimento anterior"
            disabled={active === 0}
            onClick={() => goTo(active - 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className={`${arrowCls} -right-[22px]`}
            aria-label="Próximo depoimento"
            disabled={active >= pages - 1}
            onClick={() => goTo(active + 1)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <div
            ref={trackRef}
            onScroll={update}
            className="flex gap-5 overflow-x-auto pb-1 [scrollbar-width:none] [scroll-snap-type:x_mandatory] [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="flex w-[85%] shrink-0 snap-start flex-col rounded-[2px] border border-border bg-white px-8 py-9 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                <Stars />
                <blockquote className="flex-1 text-base leading-[1.7] text-js-muted">
                  “{t.text}”
                </blockquote>
                <footer className="mt-6 flex items-center gap-3.5">
                  <div className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-js-blue-wash text-[0.9375rem] font-semibold text-js-blue-deep">
                    {t.initials}
                  </div>
                  <div>
                    <strong className="block text-[0.9375rem] text-ink">{t.name}</strong>
                    <span className="text-[0.8125rem] text-js-muted">Avaliação no Google</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Navegação do carrossel de depoimentos">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir para o slide ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className={`h-1.5 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${
                  i === active ? "w-8 bg-js-blue-deep" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas frequentes ---------------- */

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className={`${SECTION_PAD} scroll-mt-24 bg-white`}>
      <div className={CONTAINER}>
        <div data-reveal className="mb-14 max-w-[720px]">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className={H2}>Perguntas e respostas</h2>
        </div>
        <div className="mx-auto max-w-[860px]">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.q}
                data-reveal
                className="mb-3 overflow-hidden rounded-[2px] border border-border bg-white"
              >
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-6 py-[22px] text-left font-display text-base font-semibold text-ink"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  {item.q}
                  <span
                    className={`shrink-0 text-xl font-normal leading-none text-js-blue-deep transition-transform duration-300 ${
                      open ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-[22px] text-[0.9375rem] text-js-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Bio — Dra. Jéssica ---------------- */

function Bio() {
  return (
    <section id="dra-jessica" className={`${SECTION_PAD} scroll-mt-24 bg-cream`}>
      <div className={CONTAINER}>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <img
              src="/images/bio.jpg"
              alt="Dra. Jéssica Soares, cirurgiã-dentista CRO-SP 144552"
              loading="lazy"
              className="aspect-[3/2] w-full rounded-[2px] object-cover"
            />
          </div>
          <div data-reveal>
            <Eyebrow>Conheça a profissional</Eyebrow>
            <h2 className={`${H2} mb-2`}>Dra. Jéssica Soares</h2>
            <p className="mb-5 text-base font-semibold text-js-blue-deep">
              Cirurgiã-Dentista · Implantodontista e Clínica Geral
            </p>
            <span className="mb-7 inline-block rounded-full border border-border bg-white px-4 py-2 text-[0.8125rem] font-semibold tracking-[0.04em] text-ink">
              CRO: 144552/SP
            </span>
            <p className={`${LEAD} mb-4`}>
              Sou cirurgiã-dentista, formada em Odontologia, com atuação como protesista e
              implantodontista, unindo excelência técnica e sensibilidade estética na
              reabilitação de sorrisos. Possuo atualização em Cirurgia Oral Menor, o que amplia
              minha precisão e segurança em cada procedimento.
            </p>
            <p className={`${LEAD} mb-4`}>
              Meu trabalho é marcado por um olhar minucioso, planejamento personalizado e
              constante aprimoramento, sempre com foco no cuidado integral e na saúde bucal dos
              meus pacientes.
            </p>
            <div className="mb-9 mt-7 flex flex-wrap gap-2.5">
              {SPEC_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-border bg-white px-4 py-2 text-[0.8125rem] font-medium text-ink"
                >
                  {chip}
                </span>
              ))}
            </div>
            <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
              Agende sua consulta <span className={ARROW}>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Agendamento ---------------- */

function Booking() {
  return (
    <section id="agendamento" className={`${SECTION_PAD} scroll-mt-24 bg-white`}>
      <div className={CONTAINER}>
        <div data-reveal className="mx-auto max-w-[860px] text-center">
          <Eyebrow>Agendamento</Eyebrow>
          <h2 className={`${H2} mb-[18px]`}>Agende sua consulta</h2>
          <p className={`${LEAD} mx-auto mb-9 max-w-[640px]`}>
            Agende agora mesmo a sua consulta e conheça nosso atendimento de excelência.
          </p>
          <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
            Agende sua consulta <span className={ARROW}>→</span>
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-x-9 gap-y-3 text-[0.9375rem]">
            <span>
              WhatsApp: <strong className="font-semibold">(11) 95602-1384</strong>
            </span>
            <span>
              Horários: <strong className="font-semibold">a confirmar com a clínica</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Localização ---------------- */

function Location() {
  return (
    <section id="localizacao" className={`${SECTION_PAD} scroll-mt-24 bg-cream`}>
      <div className={CONTAINER}>
        <div className="grid items-stretch gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <Eyebrow>Localização</Eyebrow>
            <h2 className={H2}>Onde estamos</h2>
            <div className="my-9">
              <div className="border-t border-border py-[18px]">
                <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-js-muted">
                  Endereço — Unidade II · Balneário São Francisco
                </div>
                <div className="text-base">
                  Av. das Garoupas, 47 - Andar 2 - Balneário São Francisco, São Paulo - SP, CEP
                  04473-100
                </div>
              </div>
              <div className="border-t border-border py-[18px]">
                <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-js-muted">
                  WhatsApp
                </div>
                <div className="text-base">
                  <a href={WA} target="_blank" rel="noopener" className="font-medium text-ink">
                    (11) 95602-1384
                  </a>
                </div>
              </div>
              <div className="border-t border-border py-[18px]">
                <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-js-muted">
                  Instagram
                </div>
                <div className="text-base">
                  <a href={INSTAGRAM} target="_blank" rel="noopener" className="font-medium text-ink">
                    @js.clinicaodontologica
                  </a>
                </div>
              </div>
              <div className="border-t border-border py-[18px]">
                <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-js-muted">
                  Facebook
                </div>
                <div className="text-base">
                  <a href={FACEBOOK} target="_blank" rel="noopener" className="font-medium text-ink">
                    JS Clínica Odontológica
                  </a>
                </div>
              </div>
              <div className="border-b border-t border-border py-[18px]">
                <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-js-muted">
                  Horários de funcionamento
                </div>
                <div className="text-base">A confirmar com a clínica</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener" className={BTN_DARK}>
                Como chegar
              </a>
              <a href={MAPS_SEARCH} target="_blank" rel="noopener" className={BTN_OUTLINE}>
                Abrir no Google Maps
              </a>
            </div>
          </div>
          <div data-reveal className="min-h-[420px] overflow-hidden rounded-[2px] border border-border">
            <iframe
              title="Mapa — JS Clínica Odontológica II, Av. das Garoupas, 47, Balneário São Francisco, São Paulo - SP"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-full min-h-[420px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Rodapé ---------------- */

function SiteFooter() {
  return (
    <footer className="bg-ink pb-10 pt-[72px] text-white/75">
      <div className={CONTAINER}>
        <div className="grid gap-12 min-[900px]:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <a href="#inicio" className="font-display text-[1.375rem] font-bold tracking-[-0.02em] text-white no-underline">
              JS <span className="text-js-blue-soft">Odontologia</span>
            </a>
            <p className="mt-4 max-w-[340px] text-sm">
              JS Clínica Odontológica II — Implantodontia e Clínica Geral no Balneário São
              Francisco, zona sul de São Paulo.
            </p>
          </div>
          <div>
            <h4 className="mb-[18px] font-display text-[0.9375rem] font-semibold text-white">
              Navegação
            </h4>
            <ul className="list-none">
              {FOOTER_NAV.map((link) => (
                <li key={link.href} className="mb-2.5">
                  <a href={link.href} className="text-sm text-white/75 no-underline hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-[18px] font-display text-[0.9375rem] font-semibold text-white">
              Contato
            </h4>
            <ul className="list-none text-sm">
              <li className="mb-2.5">
                Av. das Garoupas, 47 - Andar 2 - Balneário São Francisco, São Paulo - SP, CEP
                04473-100
              </li>
              <li className="mb-2.5">
                <a href={WA} target="_blank" rel="noopener" className="text-white/75 no-underline hover:text-white">
                  (11) 95602-1384
                </a>
              </li>
              <li className="mb-2.5">
                <a href={INSTAGRAM} target="_blank" rel="noopener" className="text-white/75 no-underline hover:text-white">
                  @js.clinicaodontologica
                </a>
              </li>
              <li className="mb-2.5">
                <a href={FACEBOOK} target="_blank" rel="noopener" className="text-white/75 no-underline hover:text-white">
                  Facebook
                </a>
              </li>
              <li>
                Também atendemos na Unidade I — Diadema (SP): Av. Fábio Eduardo Ramos Esquivel,
                489 — Sala 04 — Centro, Diadema - SP, CEP 09920-575 · WhatsApp{" "}
                <a href={WA_UNIDADE_I} target="_blank" rel="noopener" className="text-white/75 no-underline hover:text-white">
                  (11) 93013-1332
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/[0.14] pt-7 text-sm text-white/50">
          <span>
            Dra. Jéssica Soares - Implantodontista e Clínica Geral - CRO: 144552/SP © 2026 Todos
            os Direitos Reservados.
          </span>
          <span>Balneário São Francisco — São Paulo, SP</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Home ---------------- */

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-white font-sans text-js-text">
      <Navbar />
      <main>
        <Hero />
        <SubHero />
        <TrustStrip />
        <IntroCards />
        <Specialist />
        <Treatments />
        <BeforeAfter />
        <HowItWorks />
        <WorthIt />
        <Testimonials />
        <Faq />
        <Bio />
        <Booking />
        <Location />
      </main>
      <SiteFooter />
    </div>
  );
}

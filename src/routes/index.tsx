// Home — JS Odontologia (Unidade II · Balneário São Francisco)
// Site real da Dra. Jéssica Soares.
// REFEITO em 2026-12-10 com o modelo VISUAL do minhaestetica
// (odonto-care-center, commit 8afa989): cards de tratamento dele (carrossel
// com foto 4:3, número, título, descrição e CTA de WhatsApp), títulos e
// tamanhos de fonte dele (H2 1.9rem/2.6rem, seções py-20 md:py-24 lg:py-30,
// container 1400px), comparador antes/depois arrastável dele
// (BeforeAfterSlider, com as fotos reais dos 6 casos, divididas em
// antes/depois), "Em três passos", "Sobre a clínica", depoimentos, FAQ,
// agendamento e localização nos layouts dele.
// A HERO é do Mara Vesper (mantida por decisão do Clayton), assim como o
// marquee e o sub-hero com o vídeo de implante.
// Textos literais do site dela e do Google; nada inventado: sem preços,
// e-mail, horários, formação/anos de experiência ou convênios. O que não foi
// encontrado segue "a confirmar com a clínica" ou fora do site.
// Descrições dos tratamentos 2, 4, 5, 6, 7 e 8 são rascunhos a validar com a
// clínica (itens 1 e 3 são paráfrases do site dela).
// Fotos dos 8 tratamentos são GERADAS (ilustrativas, 4:3) — não apresentadas
// como fotos reais da clínica. As fotos dos casos de antes/depois são reais,
// publicadas com autorização. O vídeo do sub-hero foi enviado pelo Clayton —
// procedência a confirmar com a clínica.
import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BeforeAfterCarousel,
  type BeforeAfterCase,
} from "@/components/before-after-carousel";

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
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre a clínica", href: "#clinica" },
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

const ABOUT_CHECKS = [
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
    alt: "Foto ilustrativa de implante dentário",
    desc: "Devolve função, estética e confiança ao sorriso.",
  },
  {
    num: "02",
    name: "Enxerto Ósseo",
    image: "/images/tratamentos/enxerto-osseo.jpg",
    alt: "Foto ilustrativa de enxerto ósseo",
    desc: "Prepara a base óssea para receber o implante com segurança.",
  },
  {
    num: "03",
    name: "Próteses Dentárias",
    image: "/images/tratamentos/proteses.jpg",
    alt: "Foto ilustrativa de prótese dentária",
    desc: "Naturalidade, harmonia e conforto para sorrir, falar e se alimentar.",
  },
  {
    num: "04",
    name: "Ortodontia Fixa",
    image: "/images/tratamentos/ortodontia-fixa.jpg",
    alt: "Foto ilustrativa de ortodontia fixa",
    desc: "Alinha os dentes e corrige a mordida com aparelho fixo.",
  },
  {
    num: "05",
    name: "Clínico Geral",
    image: "/images/tratamentos/clinico-geral.jpg",
    alt: "Foto ilustrativa de atendimento clínico geral",
    desc: "Cuidados preventivos e tratamentos de rotina para a saúde bucal.",
  },
  {
    num: "06",
    name: "Alinhadores Invisíveis (Invisalign)",
    image: "/images/tratamentos/alinhadores.jpg",
    alt: "Foto ilustrativa de alinhador invisível",
    desc: "Alinhamento discreto e removível, sem aparelho fixo.",
  },
  {
    num: "07",
    name: "Facetas em Resina",
    image: "/images/tratamentos/facetas.jpg",
    alt: "Foto ilustrativa de faceta em resina",
    desc: "Corrige a forma e a cor dos dentes com naturalidade.",
  },
  {
    num: "08",
    name: "Tratamento de Canal",
    image: "/images/tratamentos/canal.jpg",
    alt: "Foto ilustrativa de tratamento de canal",
    desc: "Trata o interior do dente para aliviar a dor e preservá-lo.",
  },
];

const treatmentWhatsAppUrl = (treatmentName: string) =>
  `https://wa.me/5511956021384?text=${encodeURIComponent(`Olá! Vim pelo site e gostaria de agendar uma avaliação para ${treatmentName}.`)}`;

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
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre a clínica", href: "#clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
];

/* ---------------- Utilidades de estilo (modelo minhaestetica) ---------------- */

const CONTAINER = "mx-auto max-w-[1400px] px-6 md:px-10";
const SECTION_PAD = "py-20 md:py-24 lg:py-30";
const EYEBROW = "eyebrow text-js-blue-deep";
const H2 =
  "mt-6 text-[1.9rem] font-medium leading-[1.15] tracking-tight text-ink md:text-[2.6rem]";
const LEAD = "mt-6 text-sm leading-relaxed text-muted-foreground";
const BTN_DARK =
  "arrow-move inline-flex items-center gap-3 rounded-lg bg-ink px-8 py-3.5 text-[0.85rem] tracking-[0.01em] text-primary-foreground transition-[background-color,box-shadow] duration-400 hover:bg-ink/90 hover:shadow-[0_10px_30px_-12px_rgba(26,46,43,0.5)]";
const BTN_OUTLINE =
  "inline-flex items-center rounded-lg border border-border px-6 py-3 text-[0.82rem] tracking-wide text-ink transition-colors duration-300 hover:border-js-blue-deep hover:text-js-blue-deep";
const ARROW = (
  <svg
    className="arrow size-4"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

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
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-divider bg-cream/70 shadow-[0_8px_30px_rgba(26,46,43,0.05)] backdrop-blur-[12px] backdrop-saturate-150"
          : "border-transparent bg-cream"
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
        <a
          href={WA}
          target="_blank"
          rel="noopener"
          className={`${BTN_DARK} hidden min-[1280px]:inline-flex`}
        >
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
          <a href={WA} target="_blank" rel="noopener" className={`${BTN_DARK} mt-5 w-full justify-center`}>
            Agendar consulta
          </a>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero (Mara Vesper, mantida) + marquee ---------------- */

function Hero() {
  return (
    <section
      id="inicio"
      className="relative scroll-mt-24 overflow-hidden bg-cream pb-[120px] pt-[100px] lg:flex lg:min-h-[90vh] lg:flex-col lg:justify-center lg:pb-[120px] lg:pt-[140px]"
    >
      <div className={`${CONTAINER} relative z-[1] w-full`}>
        <div className="grid items-center gap-10 lg:grid-cols-[55fr_45fr] lg:gap-16">
          <div className="flex flex-col">
            <p className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.32em] text-js-blue-deep">
              <span className="h-px w-10 bg-js-blue-deep/60" aria-hidden="true" />
              Implantodontia · Balneário São Francisco — SP
            </p>
            <h1 className="mt-7 font-serif text-[clamp(3.25rem,7vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.015em] text-ink text-balance">
              Dra. Jéssica
              <br />
              <span className="italic font-medium text-js-blue-deep">Soares</span>
            </h1>
            <p className="mt-8 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-ink">
              Implantodontista + Clínica Geral
            </p>
            <p className="mt-4 max-w-[480px] font-sans text-[1.0625rem] leading-relaxed text-js-muted text-pretty">
              Especialista em devolver mais do que dentes: autoestima e qualidade de vida.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={WA}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-sans text-[0.875rem] font-medium tracking-[0.01em] text-primary-foreground shadow-[0_10px_30px_-12px_rgba(28,40,48,0.55)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-js-text hover:shadow-[0_18px_40px_-14px_rgba(28,40,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-[18px] fill-current opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.33 11.33 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04" />
                </svg>
                Agende sua consulta
              </a>
              <a
                href="#tratamentos"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-4 font-sans text-[0.875rem] font-medium text-ink transition-all duration-500 ease-out hover:border-ink hover:bg-ink/[0.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Ver tratamentos
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-7">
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
          <div className="relative max-lg:order-first lg:pl-4">
            <img
              src="/images/hero.jpg"
              alt="Dra. Jéssica Soares, implantodontista, em seu consultório odontológico no Balneário São Francisco, zona sul de São Paulo - SP"
              className="aspect-[4/5] w-full rounded-[24px_24px_120px_24px] object-cover object-[center_20%] shadow-[0_40px_80px_-30px_rgba(28,40,48,0.35)] max-lg:rounded-[20px_20px_80px_20px] lg:aspect-[4/5.2]"
            />
            <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-ink/5 bg-cream/90 px-5 py-3.5 shadow-[0_20px_40px_-16px_rgba(28,40,48,0.3)] backdrop-blur-md lg:-left-6 lg:bottom-10">
              <span className="flex items-center gap-1.5 font-serif text-[1.6rem] font-semibold leading-none text-ink">
                <svg viewBox="0 0 24 24" className="size-[18px] fill-js-blue-deep" aria-hidden="true">
                  <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
                </svg>
                5.0
              </span>
              <span className="h-8 w-px bg-ink/15" aria-hidden="true" />
              <span className="font-sans text-[0.75rem] leading-snug text-js-muted">
                <span className="sr-only">Nota 5.0 </span>no Google
                <br />
                <span className="font-semibold text-ink">+99% de recomendação</span>
              </span>
            </div>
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

/* ---------------- Sub-hero: vídeo Implantodontia (mantido) ---------------- */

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
    <section id="implantodontia" className="scroll-mt-24 bg-background p-0">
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
          <p className={`${LEAD} mx-auto max-w-[640px]`}>
            Especialista em Implantodontia, Reabilitação Oral e Prótese Dentária, a Dra. Jéssica
            Soares oferece tratamentos completos e personalizados para cada paciente.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tratamentos (destaque + bento grid) ---------------- */

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.33 11.33 0 0 0 5.37 1.37h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

function AnimatedArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="relative">
        {children}
        <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover/cta:scale-x-100 group-focus-visible/cta:scale-x-100" aria-hidden="true" />
      </span>
      <span className="inline-block transition-transform duration-500 ease-out group-hover/cta:translate-x-1.5 group-focus-visible/cta:translate-x-1.5 motion-reduce:transition-none" aria-hidden="true">
        →
      </span>
    </>
  );
}

const CTA_LINK =
  "group/cta inline-flex items-center gap-2 self-start text-[0.85rem] font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const FEATURED_POINTS = [
  "Avaliação e planejamento individualizados",
  "Devolve a mastigação e a fala com conforto",
  "Estética natural, em harmonia com o sorriso",
  "Acompanhamento em todas as etapas",
];

function FeaturedTreatment({ t }: { t: Treatment }) {
  return (
    <article data-reveal className="group grid overflow-hidden rounded-3xl border border-line bg-card lg:grid-cols-[1.1fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[500px]">
        <img className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" src={t.image} alt={t.alt} width="960" height="720" loading="lazy" />
        <span className="absolute top-5 left-5 rounded-full bg-card/90 px-4 py-1.5 text-[0.68rem] font-medium tracking-[0.2em] text-ink uppercase backdrop-blur-sm">Tratamento principal</span>
      </div>
      <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
        <span className="font-serif text-xl text-js-blue-deep italic">{t.num}</span>
        <h3 className="mt-3 font-serif text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-ink md:text-[3.4rem]">{t.name}</h3>
        <p className="mt-6 max-w-[46ch] text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
          Substitui dentes perdidos por uma raiz artificial integrada ao osso, sobre a qual é fixada uma coroa sob medida. Devolve função, estética e confiança ao sorriso — com planejamento do primeiro exame ao acompanhamento final.
        </p>
        <ul className="mt-8 grid gap-3 text-sm leading-relaxed text-ink sm:grid-cols-2">
          {FEATURED_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-js-blue-deep" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
        <a
          href={treatmentWhatsAppUrl(t.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-3 self-start rounded-full bg-ink px-7 py-4 text-[0.875rem] font-medium tracking-[0.01em] text-primary-foreground shadow-[0_10px_30px_-12px_rgba(28,40,48,0.55)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-js-text hover:shadow-[0_18px_40px_-14px_rgba(28,40,48,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <WhatsAppGlyph className="size-[18px] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          Agendar avaliação de implante
        </a>
      </div>
    </article>
  );
}

const GRID_CELL = "w-[82%] shrink-0 snap-start sm:w-[58%] md:w-auto";

function TreatmentCard({ t }: { t: Treatment }) {
  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(28,40,48,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${GRID_CELL}`}>
      <div className="aspect-[16/10] overflow-hidden">
        <img className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none" src={t.image} alt={t.alt} width="960" height="720" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-8">
        <div className="flex items-start justify-between gap-6">
          <h3 className="text-[1.15rem] leading-snug font-medium tracking-tight text-balance text-ink">{t.name}</h3>
          <span className="font-serif text-2xl leading-none text-js-blue-deep/60 italic" aria-hidden="true">{t.num}</span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
        <a
          href={treatmentWhatsAppUrl(t.name)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${CTA_LINK} mt-8 text-ink hover:text-js-blue-deep`}
          aria-label={`Agendar avaliação de ${t.name} pelo WhatsApp`}
        >
          <AnimatedArrowLabel>Agendar avaliação</AnimatedArrowLabel>
        </a>
      </div>
    </article>
  );
}

function Treatments() {
  const featured = TREATMENTS[0]!;
  const others = TREATMENTS.slice(1);
  return (
    <section className="bg-offwhite py-20 md:py-24 lg:py-30" id="tratamentos">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div data-reveal className="md:col-span-7">
            <Eyebrow>Especialidades</Eyebrow>
            <h2 className={H2}>Conheça nossos tratamentos</h2>
          </div>
          <div data-reveal className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-muted-foreground">Do implante ao canal — oito tratamentos para cuidar do seu sorriso. Escolha um e a conversa no WhatsApp já abre com o nome do tratamento.</p>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <FeaturedTreatment t={featured} />
        </div>

        <div
          className="-mx-6 mt-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pt-2 pb-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pt-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
          role="region"
          aria-label="Outros tratamentos"
          tabIndex={0}
        >
          {others.map((t) => (
            <TreatmentCard key={t.name} t={t} />
          ))}
          <div className={`flex flex-col justify-between rounded-2xl bg-ink p-8 text-primary-foreground md:p-10 lg:col-span-2 ${GRID_CELL}`}>
            <div>
              <p className="font-serif text-[1.9rem] leading-[1.1] font-semibold text-balance md:text-[2.3rem]">Não sabe qual tratamento é o ideal para você?</p>
              <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-primary-foreground/70">Na avaliação, a Dra. Jéssica examina o seu caso e indica o melhor caminho para o seu sorriso.</p>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" className={`${CTA_LINK} mt-10 text-primary-foreground`}>
              <WhatsAppGlyph className="size-4 opacity-80" />
              <AnimatedArrowLabel>Falar com a clínica</AnimatedArrowLabel>
            </a>
          </div>
        </div>
        <p className="eyebrow mt-2 text-center text-muted-foreground md:hidden" aria-hidden="true">Deslize para ver mais →</p>
      </div>
    </section>
  );
}

/* ---------------- Antes e depois (comparador do minhaestetica) ---------------- */

const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  { n: 1, procedure: "Reabilitação com Implantes" },
  { n: 2, procedure: "Facetas em Resina" },
  { n: 3, procedure: "Reabilitação com Implantes" },
  { n: 4, procedure: "Facetas em Resina" },
  { n: 5, procedure: "Fechamento de Diastema" },
  { n: 6, procedure: "Prótese Dentária" },
];

function BeforeAfter() {
  return (
    <section className="bg-background py-20 md:py-24 lg:py-30" id="resultados">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Antes e depois</Eyebrow>
          <h2 className={H2}>Cada resultado começa com uma avaliação.</h2>
          <p className={`${LEAD} mx-auto max-w-2xl`}>
            Casos reais de pacientes da clínica. Arraste a alça para comparar o antes e o
            depois.
          </p>
        </div>
        <div className="mt-12 md:mt-16">
          <BeforeAfterCarousel cases={BEFORE_AFTER_CASES} />
        </div>
        <div className="mt-14 text-center">
          <a href={WA} target="_blank" rel="noopener" className={BTN_DARK}>
            Agende sua consulta {ARROW}
          </a>
          <p className="mx-auto mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Imagens de pacientes reais, publicadas com autorização. Os resultados podem variar
            de pessoa para pessoa.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Como funciona (layout "Em três passos") ---------------- */

function HowItWorks() {
  return (
    <section className="bg-offwhite py-20 md:py-24 lg:py-30" id="como-funciona">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className={H2}>Em três passos</h2>
          <p className={LEAD}>Do primeiro contato ao pós-atendimento, tudo pensado para ser simples — inclusive pelo celular.</p>
        </div>
        <ul className="mt-12 grid gap-px border-t border-border">
          {STEPS.map((step) => (
            <li key={step.num} className="flex items-start gap-5 border-b border-border py-5">
              <span className="eyebrow mt-1 shrink-0 text-js-blue-deep">{step.num}</span>
              <div>
                <p className="text-[0.95rem] font-medium text-ink">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <a className={`${BTN_DARK} mt-12 max-md:mx-auto max-md:flex max-md:w-max`} href={WA} target="_blank" rel="noopener noreferrer">Agende sua consulta {ARROW}</a>
      </div>
    </section>
  );
}

/* ---------------- Sobre a clínica / Dra. Jéssica ---------------- */

function About() {
  return (
    <section className="bg-background py-20 md:py-24 lg:py-30" id="clinica">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-12 md:gap-20 md:px-10">
        <div data-reveal className="md:col-span-6">
          <div className="relative overflow-hidden">
            <img className="aspect-[4/5] w-full object-cover transition-transform duration-[1600ms] ease-out hover:scale-[1.02]" src="/images/retrato.jpg" alt="Dra. Jéssica Soares em seu consultório odontológico" width="1280" height="1600" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 border border-background/40" />
          </div>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:pt-10">
          <div data-reveal>
            <Eyebrow>Sobre a clínica</Eyebrow>
            <h2 className="mt-6 text-[1.8rem] font-medium leading-[1.18] tracking-tight text-ink md:text-[2.4rem]">Dra. Jéssica Soares</h2>
            <p className="mt-4 text-base font-semibold text-js-blue-deep">
              Cirurgiã-Dentista · Implantodontista e Clínica Geral
            </p>
            <span className="mb-7 mt-4 inline-block rounded-full border border-border bg-white px-4 py-2 text-[0.8125rem] font-semibold tracking-[0.04em] text-ink">
              CRO: 144552/SP
            </span>
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                Sou cirurgiã-dentista, formada em Odontologia, com atuação como protesista e
                implantodontista, unindo excelência técnica e sensibilidade estética na
                reabilitação de sorrisos. Possuo atualização em Cirurgia Oral Menor, o que amplia
                minha precisão e segurança em cada procedimento.
              </p>
              <p>
                Meu trabalho é marcado por um olhar minucioso, planejamento personalizado e
                constante aprimoramento, sempre com foco no cuidado integral e na saúde bucal dos
                meus pacientes.
              </p>
              <p>
                Dra. Jéssica Soares é reconhecida por sua atuação clínica e pelo domínio em
                Implantes, Enxerto Ósseo, Reabilitação Oral e Prótese Dentária, além de sua
                experiência em Odontologia Estética e Harmonização Facial. Seu compromisso é
                oferecer um atendimento humanizado e qualificado, com foco em segurança,
                naturalidade e resultados duradouros para cada paciente.
              </p>
            </div>
          </div>
          <div data-reveal>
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
            <ul className="grid gap-px border-t border-border">
              {ABOUT_CHECKS.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-border py-5">
                  <svg className="mt-0.5 size-4 shrink-0 text-js-blue-deep" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <div className="font-display text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-ink">95%</div>
                <div className="mt-2 text-sm text-muted-foreground">Pacientes satisfeitos</div>
              </div>
              <div>
                <div className="font-display text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-ink">99%</div>
                <div className="mt-2 text-sm text-muted-foreground">Recomendam os nossos serviços</div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Fonte: Perfil de Empresa do Google</p>
            <div className="mt-12 flex flex-wrap items-center gap-4 max-md:justify-center">
              <a className={BTN_DARK} href={WA} target="_blank" rel="noopener noreferrer">Agende sua consulta {ARROW}</a>
              <a className={BTN_OUTLINE} href="#tratamentos">Conhecer tratamentos</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Depoimentos (carrossel reestilizado) ---------------- */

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
    "absolute top-[38%] z-10 hidden size-11 items-center justify-center rounded-full border border-border bg-white/90 text-ink shadow-soft transition-[border-color,color,opacity] duration-200 hover:border-js-blue-deep hover:text-js-blue-deep disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <section id="depoimentos" className="bg-offwhite py-20 md:py-24 lg:py-30">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Depoimentos de pacientes</Eyebrow>
          <h2 className={H2}>O que dizem sobre nós</h2>
          <p className={`${LEAD} max-w-[640px]`}>
            Confira as opiniões reais de pacientes realizadas no Perfil Profissional da Dra.
            Jéssica Soares no Google.
          </p>
        </div>
        <div className="relative mt-20">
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
            className="flex gap-6 overflow-x-auto pb-1 [scrollbar-width:none] [scroll-snap-type:x_mandatory] [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.name}
                className="flex w-[85%] shrink-0 snap-start flex-col border border-border bg-offwhite p-8 transition-colors duration-500 hover:bg-background sm:w-[calc((100%-24px)/2)] md:p-10 lg:w-[calc((100%-48px)/3)]"
              >
                <Stars />
                <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{t.text}”
                </blockquote>
                <footer className="mt-8 flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-js-blue-wash text-[0.7rem] tracking-[0.12em] text-ink">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm text-ink">{t.name}</span>
                    <span className="eyebrow text-muted-foreground">Avaliação no Google</span>
                  </span>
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
                  i === active ? "w-8 bg-js-blue-deep" : "w-1.5 bg-border hover:bg-js-blue-deep/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas frequentes (linhas do minhaestetica, com acordeão) ---------------- */

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-background py-20 md:py-24 lg:py-30">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className={H2}>Perguntas e respostas</h2>
        </div>
        <ul className="mt-12 grid gap-px border-t border-border">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <li key={item.q} data-reveal className="border-b border-border py-5">
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-0 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span className="text-[0.95rem] font-medium text-ink">{item.q}</span>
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
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Agendamento (faixa do minhaestetica) ---------------- */

function Booking() {
  return (
    <section className="relative overflow-hidden bg-js-blue-wash py-20 md:py-24 lg:py-30">
      <div className="pointer-events-none absolute -top-24 -left-16 size-72 border border-js-blue-soft/60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-[-6rem] size-96 border border-js-blue-soft/50" aria-hidden="true" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 hidden h-px w-[70%] -translate-x-1/2 bg-js-blue-soft/60 md:block" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-6 text-center md:px-10">
        <div data-reveal>
          <Eyebrow>Agendamento</Eyebrow>
          <h2 className="mx-auto mt-8 max-w-[24ch] text-[2rem] font-medium leading-[1.12] tracking-tight text-ink md:text-[2.9rem]">Agende sua consulta</h2>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">Agende agora mesmo a sua consulta e conheça nosso atendimento de excelência.</p>
          <a className={`${BTN_DARK} mt-12`} href={WA} target="_blank" rel="noopener noreferrer">Agende sua consulta {ARROW}</a>
          <p className="eyebrow mt-8 text-muted-foreground">WhatsApp (11) 95602-1384 — Horários: a confirmar com a clínica</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Localização (layout "Onde estamos") ---------------- */

function Location() {
  return (
    <section className="bg-background py-20 md:py-24 lg:py-30" id="localizacao">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Nossa localização</Eyebrow>
          <h2 className={H2}>Onde estamos</h2>
        </div>
        <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-20">
          <div data-reveal className="md:col-span-5">
            <dl className="border-t border-border">
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Endereço — Unidade II · Balneário São Francisco</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">Av. das Garoupas, 47 - Andar 2 - Balneário São Francisco, São Paulo - SP, CEP 04473-100</dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Telefone / WhatsApp</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  <a href={WA} target="_blank" rel="noopener" className="font-medium text-ink no-underline transition-colors duration-300 hover:text-js-blue-deep">(11) 95602-1384</a>
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Instagram</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  <a href={INSTAGRAM} target="_blank" rel="noopener" className="font-medium text-ink no-underline transition-colors duration-300 hover:text-js-blue-deep">@js.clinicaodontologica</a>
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Facebook</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">
                  <a href={FACEBOOK} target="_blank" rel="noopener" className="font-medium text-ink no-underline transition-colors duration-300 hover:text-js-blue-deep">JS Clínica Odontológica</a>
                </dd>
              </div>
              <div className="border-b border-border py-6">
                <dt className="eyebrow text-muted-foreground">Horários</dt>
                <dd className="mt-2 text-[0.95rem] text-ink">A confirmar com a clínica</dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3.5">
              <a href={MAPS_DIRECTIONS} target="_blank" rel="noopener" className={BTN_DARK}>
                Como chegar {ARROW}
              </a>
              <a href={MAPS_SEARCH} target="_blank" rel="noopener" className={BTN_OUTLINE}>
                Abrir no Google Maps
              </a>
            </div>
          </div>
          <div data-reveal className="min-h-[420px] overflow-hidden rounded-[2px] border border-border md:col-span-6 md:col-start-7">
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

/* ---------------- Rodapé (claro, do minhaestetica) ---------------- */

function SiteFooter() {
  return (
    <footer className="bg-offwhite pt-24 pb-10">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-display text-[1.5rem] font-medium tracking-tight text-ink">JS Odontologia</span>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              JS Clínica Odontológica II — Implantodontia e Clínica Geral no Balneário São
              Francisco, zona sul de São Paulo.
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-js-blue-deep">Navegação</p>
            <ul className="mt-6 space-y-3">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a className="text-sm text-muted-foreground transition-colors duration-300 hover:text-js-blue-deep" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-js-blue-deep">Contato</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>Av. das Garoupas, 47 - Andar 2 - Balneário São Francisco, São Paulo - SP, CEP 04473-100</li>
              <li>
                <a href={WA} target="_blank" rel="noopener" className="transition-colors duration-300 hover:text-js-blue-deep">(11) 95602-1384</a>
              </li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener" className="transition-colors duration-300 hover:text-js-blue-deep">@js.clinicaodontologica</a>
              </li>
              <li>
                <a href={FACEBOOK} target="_blank" rel="noopener" className="transition-colors duration-300 hover:text-js-blue-deep">Facebook</a>
              </li>
              <li>
                Também atendemos na Unidade I — Diadema (SP): Av. Fábio Eduardo Ramos Esquivel,
                489 — Sala 04 — Centro, Diadema - SP, CEP 09920-575 · WhatsApp{" "}
                <a href={WA_UNIDADE_I} target="_blank" rel="noopener" className="transition-colors duration-300 hover:text-js-blue-deep">(11) 93013-1332</a>
              </li>
            </ul>
            <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
              <li>Horários: a confirmar com a clínica</li>
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-border pt-8">
          <p className="eyebrow text-muted-foreground">© 2026 DRA. JÉSSICA SOARES — IMPLANTODONTISTA E CLÍNICA GERAL. TODOS OS DIREITOS RESERVADOS.</p>
          <p className="eyebrow text-muted-foreground">BALNEÁRIO SÃO FRANCISCO — SÃO PAULO, SP</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Home ---------------- */

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background font-sans text-js-text">
      <Navbar />
      <main>
        <Hero />
        <SubHero />
        <Treatments />
        <BeforeAfter />
        <HowItWorks />
        <About />
        <Testimonials />
        <Faq />
        <Booking />
        <Location />
      </main>
      <SiteFooter />
    </div>
  );
}

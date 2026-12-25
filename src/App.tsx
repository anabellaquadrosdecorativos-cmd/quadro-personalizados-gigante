import { ArrowDown, Check, ShieldCheck, Truck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PERSONALIZED_EXAMPLE_OPTIONS,
  PROCESS_STEPS,
  SIZE_OPTIONS,
  THEMES,
  UNIFIED_FINISH,
  WHATSAPP_DISPLAY,
} from './data/catalog';
import { CatalogRequestBar } from './components/CatalogRequestBar';
import { GalleryImage } from './components/GalleryImage';
import { Header } from './components/Header';
import { PhotoProductCard } from './components/PhotoProductCard';
import { ReadyArtGallery } from './components/ReadyArtGallery';
import { SpecialArtSection } from './components/SpecialArtSection';
import { WallScalePreview } from './components/WallScalePreview';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Olá! Vi o site e gostaria de encomendar um Quadro Gigante Personalizado com acabamento ${UNIFIED_FINISH}.`
  );

  const floatingWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Tenho interesse nos Quadros Gigantes com Borda Infinita e gostaria de tirar uma dúvida.'
  );

  const wideThemes = THEMES.filter((t) => t.featuredWide);
  const standardThemes = THEMES.filter((t) => !t.featuredWide);

  return (
    <div id="inicio" className="min-h-screen bg-[#F8F7F4] text-[#171717]">
      <Header />

      <main>
        {/* 1. Topo (Hero) */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-10 lg:px-8 lg:pb-28 lg:pt-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-medium text-[#57534E]">
                Impressão fotográfica HD · Borda Infinita
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#171717] [text-wrap:balance]">
                Quadros Gigantes Personalizados
              </h1>

              <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[#525252] sm:text-[1.0625rem]">
                Suas fotos ou artes favoritas com impressão fotográfica HD de
                alto padrão em nosso acabamento exclusivo{' '}
                <strong className="font-semibold text-[#171717]">
                  {UNIFIED_FINISH}
                </strong>
                : a imagem envolve as laterais da peça com visual limpo e
                moderno, pronto para pendurar.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#171717] px-7 py-3.5 text-sm font-medium text-[#F8F7F4] whitespace-nowrap transition-colors hover:bg-[#157A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Encomendar no WhatsApp</span>
                </a>

                <a
                  href="#medidas"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#171717]/30 pb-0.5 text-sm font-medium text-[#171717] whitespace-nowrap transition-colors hover:border-[#171717]"
                >
                  <span>Ver tamanhos e preços</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-10 border-t border-[#E5E3DC] pt-6 text-xs leading-relaxed text-[#57534E]">
                <span>Aprovação digital antes de produzir</span>
                <span className="mx-2 text-[#A8A29E]" aria-hidden="true">
                  ·
                </span>
                <span>Pronto para pendurar</span>
                <span className="mx-2 text-[#A8A29E]" aria-hidden="true">
                  ·
                </span>
                <span>Envio seguro</span>
              </div>
            </div>

            {/* Hero Architectural Visual Column */}
            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] overflow-hidden bg-[#ECEAE4] sm:min-h-[400px] lg:min-h-[500px]">
                <GalleryImage
                  src="/imagens/religioso-01.jpg"
                  alt="Quadro gigante com Borda Infinita de Jesus Cristo, Leão e três cruzes em sala moderna"
                  fallbackTitle="Quadros Gigantes Personalizados"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quadros Personalizados com Sua Foto */}
        <section
          id="personalizados"
          className="border-t border-[#E5E3DC] bg-[#FFFFFF] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E5E3DC] pb-10 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#57534E]">
                  Com a sua própria foto
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
                  Quadros Personalizados com Sua Foto
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#525252]">
                Produzimos cada quadro em acabamento exclusivo{' '}
                {UNIFIED_FINISH}, com tratamento profissional de cor, nitidez e
                enquadramento.
              </p>
            </div>

            {/* First row: 2 wide feature themes */}
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
              {wideThemes.map((theme) => (
                <PhotoProductCard
                  key={theme.id}
                  title={theme.title}
                  image={theme.image}
                  alt={theme.alt}
                  kicker={`Personalizado · ${theme.caption}`}
                  description={theme.description}
                  orderSubject={`Quadro Personalizado com Minha Foto — Tema ${theme.title}`}
                  buttonLabel="Encomendar no WhatsApp"
                  surface="alabaster"
                  isWide
                />
              ))}
            </div>

            {/* Second row: 3 balanced themes */}
            <div className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-12 lg:gap-8">
              {standardThemes.map((theme) => (
                <PhotoProductCard
                  key={theme.id}
                  title={theme.title}
                  image={theme.image}
                  alt={theme.alt}
                  kicker={`Personalizado · ${theme.caption}`}
                  description={theme.description}
                  orderSubject={`Quadro Personalizado com Minha Foto — Tema ${theme.title}`}
                  buttonLabel="Encomendar no WhatsApp"
                  surface="alabaster"
                />
              ))}
            </div>

            {/* Interactive dropdown catalog request for Personalizados */}
            <CatalogRequestBar
              id="personalized-theme-select"
              heading="Quer ver mais exemplos de Personalizados?"
              description="Escolha o tema abaixo para receber opções reais no WhatsApp:"
              selectLabel="Selecionar tema de quadros personalizados"
              options={PERSONALIZED_EXAMPLE_OPTIONS}
              buttonLabel="Receber exemplos no WhatsApp"
              messagePrefix="Olá! Gostaria de ver mais exemplos de quadros personalizados no tema: "
              surface="alabaster"
            />
          </div>
        </section>

        {/* 3. Galeria de Artes Prontas por Categoria */}
        <ReadyArtGallery />

        {/* 4. Serviços Especiais de Arte & Edição + Seletor Rápido WhatsApp */}
        <SpecialArtSection />

        {/* 5. Tabela de Medidas e Preços (4 colunas) */}
        <section
          id="medidas"
          className="border-t border-[#E5E3DC] bg-[#F8F7F4] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 border-b border-[#E5E3DC] pb-10 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#57534E]">
                  Tabela de medidas e preços
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
                  Compare o tamanho real na sua parede
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                  Todas as simulações abaixo usam um sofá padrão de 220 cm como
                  escala proporcional para facilitar sua escolha.
                </p>
              </div>

              {/* Single unified finish highlight (not a toggle) */}
              <div className="border-t border-[#E5E3DC] pt-4 lg:border-t-0 lg:pt-0 lg:text-right">
                <p className="text-sm font-semibold text-[#171717]">
                  Acabamento único: Borda Infinita
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#525252]">
                  <li className="inline-flex items-center gap-1.5 lg:justify-end">
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#157A3F]"
                      aria-hidden="true"
                    />
                    <span>Impressão contínua nas laterais com moldura interna oculta</span>
                  </li>
                  <li className="block text-[#57534E]">
                    Pronto para pendurar diretamente na parede
                  </li>
                </ul>
              </div>
            </div>

            {/* 4-column desktop / 1-column mobile responsive pricing grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {SIZE_OPTIONS.map((size) => {
                const isFeatured = Boolean(size.featured);
                const message = `Olá! Quero encomendar um quadro gigante no tamanho ${size.label} (${size.price}) com acabamento ${UNIFIED_FINISH}.`;
                const orderUrl = buildWhatsAppUrl(message);

                return (
                  <article
                    key={size.id}
                    className={`flex flex-col justify-between border transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${
                      isFeatured
                        ? 'border-[#171717] bg-[#171717] text-[#F8F7F4]'
                        : 'border-[#E5E3DC] bg-[#FFFFFF] text-[#171717]'
                    }`}
                  >
                    <div>
                      <WallScalePreview
                        widthCm={size.widthCm}
                        heightCm={size.heightCm}
                        featured={isFeatured}
                      />

                      <div className="px-6 pb-6 pt-5">
                        <div className="min-h-[20px]">
                          {isFeatured ? (
                            <p className="text-xs font-medium text-[#D6D3CB]">
                              {size.highlightLabel}
                            </p>
                          ) : (
                            <p className="text-xs text-[#57534E]">
                              {size.orientationNote}
                            </p>
                          )}
                        </div>

                        <h3
                          className={`mt-1.5 font-serif text-2xl font-semibold tabular-nums ${
                            isFeatured ? 'text-[#FFFFFF]' : 'text-[#171717]'
                          }`}
                        >
                          {size.label}
                        </h3>

                        <p
                          className={`mt-3 font-sans text-2xl font-semibold tabular-nums tracking-tight ${
                            isFeatured ? 'text-[#FFFFFF]' : 'text-[#171717]'
                          }`}
                        >
                          {size.price}
                        </p>

                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            isFeatured ? 'text-[#D6D3CB]' : 'text-[#525252]'
                          }`}
                        >
                          {size.roomSuggestion}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <a
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                          isFeatured
                            ? 'bg-[#F8F7F4] text-[#171717] hover:bg-[#157A3F] hover:text-[#FFFFFF] focus-visible:outline-[#F8F7F4]'
                            : 'bg-[#171717] text-[#F8F7F4] hover:bg-[#157A3F] focus-visible:outline-[#171717]'
                        }`}
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Quero esse tamanho</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Como Funciona (3 passos simples) */}
        <section
          id="como-funciona"
          className="border-t border-[#E5E3DC] bg-[#FFFFFF] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#57534E]">
                Como funciona
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
                Do envio da foto à parede em 3 passos simples
              </h2>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-12">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="border-t border-[#171717] pt-6"
                >
                  <span className="font-serif text-3xl font-semibold tabular-nums text-[#171717]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#171717]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet assurance bar directly supporting the ordering process */}
            <div className="mt-16 grid gap-6 border-t border-[#E5E3DC] pt-10 md:grid-cols-2 lg:gap-12">
              <div className="flex items-start gap-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#171717]">
                    Garantia de qualidade fotográfica
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                    Revisamos resolução, cor e enquadramento com você antes de
                    iniciar a produção.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Truck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#171717]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#171717]">
                    Embalagem reforçada e envio seguro
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                    Proteção de cantos e estrutura rígida para o seu quadro
                    chegar intacto até a sua casa.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-14">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#171717] px-7 py-3.5 text-sm font-medium text-[#F8F7F4] whitespace-nowrap transition-colors hover:bg-[#157A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enviar minha foto no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="border-t border-[#E5E3DC] bg-[#171717] text-[#F8F7F4]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold tracking-tight text-[#FFFFFF]">
                Quadros Gigantes Personalizados
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C7C4BC]">
                Impressão fotográfica HD de alto padrão em acabamento exclusivo{' '}
                {UNIFIED_FINISH}, com a imagem envolvendo as laterais da peça e
                visual limpo pronto para pendurar.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-sm font-semibold text-[#FFFFFF]">Navegação</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C7C4BC]">
                <li>
                  <a href="#personalizados" className="hover:text-[#FFFFFF]">
                    Personalizados
                  </a>
                </li>
                <li>
                  <a href="#galeria-pronta" className="hover:text-[#FFFFFF]">
                    Galeria Pronta
                  </a>
                </li>
                <li>
                  <a href="#servicos-arte" className="hover:text-[#FFFFFF]">
                    Serviços de Arte
                  </a>
                </li>
                <li>
                  <a href="#medidas" className="hover:text-[#FFFFFF]">
                    Tamanhos e Preços
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-[#FFFFFF]">
                Atendimento direto
              </p>
              <p className="mt-4 text-sm text-[#C7C4BC]">
                Faça seu pedido ou tire dúvidas diretamente pelo WhatsApp:
              </p>
              <a
                href={floatingWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2.5 text-lg font-semibold tabular-nums text-[#FFFFFF] transition-colors hover:text-[#86EFAC]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <p className="mt-4 text-xs leading-relaxed text-[#A8A29E]">
                Garantia de qualidade · Envio seguro com embalagem reforçada
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#2E2D2A] pt-8 text-xs text-[#A8A29E] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Quadros Gigantes Personalizados.
              Todos os direitos reservados.
            </p>
            <p>Atendimento exclusivo via WhatsApp {WHATSAPP_DISPLAY}</p>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante do WhatsApp */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar no WhatsApp ${WHATSAPP_DISPLAY}`}
        title={`WhatsApp ${WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#157A3F] text-[#FFFFFF] shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-105 hover:bg-[#116232] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

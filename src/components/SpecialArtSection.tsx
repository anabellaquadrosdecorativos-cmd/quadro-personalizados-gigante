import { useRef, useState } from 'react';
import { Check, Layers, Sparkles, Wand2 } from 'lucide-react';
import {
  buildWhatsAppUrl,
  QUICK_SERVICE_OPTIONS,
  QUICK_SIZE_OPTIONS,
  SPECIAL_ART_SERVICES,
  UNIFIED_FINISH,
} from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

const SERVICE_ICONS: Record<string, typeof Sparkles> = {
  restauracao: Sparkles,
  juncao: Layers,
  'troca-fundo': Wand2,
};

export function SpecialArtSection() {
  const [selectedService, setSelectedService] = useState<string>(
    QUICK_SERVICE_OPTIONS[0]
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    QUICK_SIZE_OPTIONS[3]
  );
  const [note, setNote] = useState('');
  const formRef = useRef<HTMLDivElement | null>(null);

  const trimmedNote = note.trim();
  const whatsappMessage = [
    `Olá! Gostaria de solicitar um orçamento de quadro gigante com acabamento ${UNIFIED_FINISH}.`,
    `Serviço desejado: ${selectedService}`,
    `Tamanho desejado: ${selectedSize}`,
    trimmedNote ? `Observação: ${trimmedNote}` : null,
    'Vou anexar as fotos aqui na conversa!',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  function handleSelectCard(optionValue: string) {
    setSelectedService(optionValue);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  return (
    <section
      id="servicos-arte"
      className="border-t border-[#E5E3DC] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E3DC] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#57534E]">
              Preparação de imagem · Borda Infinita
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
              Serviços Especiais de Arte &amp; Edição
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525252]">
            Antes de imprimir seu quadro com acabamento exclusivo{' '}
            {UNIFIED_FINISH}, preparamos e ajustamos cada detalhe da imagem.
          </p>
        </div>

        {/* 3 Explanatory Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {SPECIAL_ART_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
            const isSelected = selectedService === service.optionValue;

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between border bg-[#F8F7F4] p-7 transition-colors ${
                  isSelected ? 'border-[#171717]' : 'border-[#E5E3DC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-2xl font-semibold tabular-nums text-[#171717]">
                      {service.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center bg-[#FFFFFF] text-[#171717]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-semibold leading-snug text-[#171717]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#ECEAE4] pt-4">
                  <button
                    type="button"
                    onClick={() => handleSelectCard(service.optionValue)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                      isSelected
                        ? 'text-[#157A3F]'
                        : 'text-[#171717] hover:text-[#157A3F]'
                    }`}
                  >
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {isSelected ? 'Selecionado abaixo' : 'Selecionar este serviço'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mini-formulário / Seletor rápido para WhatsApp */}
        <div
          ref={formRef}
          className="mt-12 border border-[#E5E3DC] bg-[#F8F7F4] p-7 sm:p-9 lg:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Controls */}
            <div className="space-y-7 lg:col-span-7">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#171717]">
                  Monte seu pedido rápido
                </h3>
                <p className="mt-1.5 text-sm text-[#525252]">
                  Escolha as opções abaixo e abra o WhatsApp com a mensagem
                  pronta para anexar suas fotos.
                </p>
              </div>

              {/* Service selector */}
              <fieldset>
                <legend className="text-sm font-semibold text-[#171717]">
                  O que você deseja fazer?
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {QUICK_SERVICE_OPTIONS.map((option) => {
                    const active = selectedService === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedService(option)}
                        className={`min-h-[44px] border px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                          active
                            ? 'border-[#171717] bg-[#171717] text-[#F8F7F4]'
                            : 'border-[#E5E3DC] bg-[#F8F7F4] text-[#404040] hover:border-[#171717]/40 hover:text-[#171717]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Size selector */}
              <fieldset>
                <legend className="text-sm font-semibold text-[#171717]">
                  Qual o tamanho desejado?
                </legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {QUICK_SIZE_OPTIONS.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[42px] border px-4 py-2 text-sm font-medium tabular-nums whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                          active
                            ? 'border-[#171717] bg-[#171717] text-[#F8F7F4]'
                            : 'border-[#E5E3DC] bg-[#F8F7F4] text-[#404040] hover:border-[#171717]/40 hover:text-[#171717]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Optional note */}
              <div>
                <label
                  htmlFor="art-order-note"
                  className="block text-sm font-semibold text-[#171717]"
                >
                  Observação{' '}
                  <span className="font-normal text-[#57534E]">(opcional)</span>
                </label>
                <textarea
                  id="art-order-note"
                  rows={3}
                  maxLength={240}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ex.: Quero unir duas fotos da minha família e deixar o fundo em tom neutro claro."
                  className="mt-2.5 w-full resize-none border border-[#D6D3CB] bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#78716C] focus:border-[#171717] focus:outline-none"
                />
              </div>
            </div>

            {/* Live summary & CTA */}
            <div className="flex flex-col justify-between border-t border-[#E5E3DC] pt-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className="text-sm font-semibold text-[#171717]">
                  Resumo da mensagem
                </p>
                <p className="mt-1 text-xs text-[#57534E]">
                  Este texto já abrirá pronto no seu WhatsApp:
                </p>

                <div className="mt-4 border border-[#E5E3DC] bg-[#FFFFFF] p-5 text-sm leading-relaxed text-[#404040] whitespace-pre-line">
                  {whatsappMessage}
                </div>
              </div>

              <div className="mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#171717] px-5 py-3.5 text-center text-sm font-medium text-[#F8F7F4] transition-colors hover:bg-[#157A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Enviar Foto e Pedir Orçamento no WhatsApp</span>
                </a>
                <p className="mt-3 text-center text-xs text-[#57534E]">
                  Sem compromisso · Avaliamos suas fotos antes da produção
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

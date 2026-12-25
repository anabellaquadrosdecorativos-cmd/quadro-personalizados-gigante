import { useState } from 'react';
import {
  buildWhatsAppUrl,
  SIZE_OPTIONS,
  SizeOption,
  UNIFIED_FINISH,
} from '../data/catalog';
import { GalleryImage } from './GalleryImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PhotoProductCardProps {
  title: string;
  image: string;
  alt: string;
  kicker: string;
  description: string;
  orderSubject: string;
  buttonLabel?: string;
  objectPosition?: string;
  surface?: 'white' | 'alabaster';
  isWide?: boolean;
}

export function PhotoProductCard({
  title,
  image,
  alt,
  kicker,
  description,
  orderSubject,
  buttonLabel = 'Encomendar no WhatsApp',
  objectPosition = 'object-center',
  surface = 'white',
  isWide = false,
}: PhotoProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);

  const displayedPrice = selectedSize ? selectedSize.price : 'R$ 199,90';
  const pricePrefix = selectedSize ? '' : 'A partir de ';

  const whatsappMessage = selectedSize
    ? [
        `Olá! Gostaria de encomendar: ${orderSubject}.`,
        `Tamanho escolhido: ${selectedSize.label}`,
        `Valor: ${selectedSize.price}`,
        `Acabamento: ${UNIFIED_FINISH}`,
      ].join('\n')
    : [
        `Olá! Gostaria de encomendar: ${orderSubject}.`,
        'Valor base: A partir de R$ 199,90 (gostaria de definir o tamanho ideal)',
        `Acabamento: ${UNIFIED_FINISH}`,
      ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const cardSurfaceClass =
    surface === 'white'
      ? 'border-[#E5E3DC] bg-[#FFFFFF]'
      : 'border-[#E5E3DC] bg-[#F8F7F4]';

  const unselectedOptionClass =
    surface === 'white'
      ? 'border-[#E5E3DC] bg-[#F8F7F4] text-[#404040] hover:border-[#171717]/40 hover:text-[#171717]'
      : 'border-[#E5E3DC] bg-[#FFFFFF] text-[#404040] hover:border-[#171717]/40 hover:text-[#171717]';

  return (
    <article
      className={`group flex flex-col justify-between border ${cardSurfaceClass}`}
    >
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECEAE4]">
          <GalleryImage
            src={image}
            alt={alt}
            fallbackTitle={title}
            className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${objectPosition}`}
          />
        </div>

        <div className={isWide ? 'px-6 pt-5 sm:px-7 sm:pt-6' : 'px-6 pt-5'}>
          <p className="text-xs text-[#57534E]">{kicker}</p>

          <h3
            className={`mt-1.5 font-serif font-semibold leading-snug text-[#171717] ${
              isWide ? 'text-2xl' : 'text-xl'
            }`}
          >
            {title}
          </h3>

          {/* Dynamic Price Highlight right below the title */}
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <p className="font-sans text-lg font-semibold tabular-nums text-[#171717]">
              {pricePrefix && (
                <span className="text-sm font-normal text-[#525252]">
                  {pricePrefix}
                </span>
              )}
              {displayedPrice}
            </p>
            {selectedSize && (
              <span className="text-xs text-[#57534E] tabular-nums">
                · {selectedSize.label}
              </span>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
            {description}
          </p>
        </div>
      </div>

      <div className={isWide ? 'p-6 pt-5 sm:px-7 sm:pb-7' : 'p-6 pt-5'}>
        {/* Clickable 4-option size selector inside the card */}
        <fieldset>
          <legend className="text-xs font-medium text-[#57534E]">
            Escolha a medida:
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {SIZE_OPTIONS.map((option) => {
              const active = selectedSize?.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSize(option)}
                  className={`flex min-h-[44px] flex-col items-center justify-center border px-2 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                    active
                      ? 'border-[#171717] bg-[#171717] text-[#F8F7F4]'
                      : unselectedOptionClass
                  }`}
                >
                  <span className="text-xs font-semibold leading-tight tabular-nums whitespace-nowrap">
                    {option.label}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] leading-tight tabular-nums whitespace-nowrap ${
                      active ? 'text-[#D6D3CB]' : 'text-[#57534E]'
                    }`}
                  >
                    {option.price}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#171717] px-4 py-3 text-center text-sm font-medium leading-tight text-[#F8F7F4] transition-colors hover:bg-[#157A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>{buttonLabel}</span>
        </a>
      </div>
    </article>
  );
}

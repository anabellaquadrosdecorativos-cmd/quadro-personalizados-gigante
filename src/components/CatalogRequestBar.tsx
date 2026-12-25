import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CatalogRequestBarProps {
  id: string;
  heading: string;
  description: string;
  selectLabel: string;
  options: readonly string[];
  syncedValue?: string;
  buttonLabel: string;
  messagePrefix: string;
  surface?: 'white' | 'alabaster';
}

export function CatalogRequestBar({
  id,
  heading,
  description,
  selectLabel,
  options,
  syncedValue,
  buttonLabel,
  messagePrefix,
  surface = 'white',
}: CatalogRequestBarProps) {
  const [selected, setSelected] = useState<string>(
    syncedValue && options.includes(syncedValue) ? syncedValue : options[0]
  );

  useEffect(() => {
    if (syncedValue && options.includes(syncedValue)) {
      setSelected(syncedValue);
    }
  }, [syncedValue, options]);

  const whatsappUrl = buildWhatsAppUrl(`${messagePrefix}${selected}.`);

  const containerClass =
    surface === 'white'
      ? 'border-[#171717]/20 bg-[#FFFFFF]'
      : 'border-[#171717]/20 bg-[#F8F7F4]';

  const selectSurfaceClass =
    surface === 'white' ? 'bg-[#F8F7F4]' : 'bg-[#FFFFFF]';

  return (
    <div className={`mt-10 border p-7 sm:p-8 ${containerClass}`}>
      <div className="max-w-2xl">
        <h3 className="font-serif text-xl font-semibold text-[#171717] sm:text-2xl">
          {heading}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
          {description}
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <label htmlFor={id} className="sr-only">
            {selectLabel}
          </label>
          <select
            id={id}
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className={`min-h-[48px] w-full appearance-none border border-[#D6D3CB] py-3 pl-4 pr-10 text-sm font-medium text-[#171717] focus:border-[#171717] focus:outline-none ${selectSurfaceClass}`}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525252]"
            aria-hidden="true"
          />
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 border border-[#171717] bg-[#FFFFFF] px-6 py-3 text-center text-sm font-medium text-[#171717] transition-colors hover:border-[#157A3F] hover:bg-[#157A3F] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>{buttonLabel}</span>
        </a>
      </div>
    </div>
  );
}

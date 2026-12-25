import { useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GalleryCategoryId,
  READY_ART_GALLERY,
  READY_CATALOG_OPTIONS,
  UNIFIED_FINISH,
} from '../data/catalog';
import { CatalogRequestBar } from './CatalogRequestBar';
import { PhotoProductCard } from './PhotoProductCard';

export function ReadyArtGallery() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategoryId>('todos');

  const filteredItems =
    activeCategory === 'todos'
      ? READY_ART_GALLERY
      : READY_ART_GALLERY.filter((item) => item.category === activeCategory);

  const syncedDropdownCategory =
    activeCategory === 'todos'
      ? undefined
      : GALLERY_CATEGORIES.find((cat) => cat.id === activeCategory)?.label;

  return (
    <section
      id="galeria-pronta"
      className="border-t border-[#E5E3DC] bg-[#F8F7F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E3DC] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#57534E]">
              Acervo selecionado · Borda Infinita
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl [text-wrap:balance]">
              Galeria de Artes Prontas por Categoria
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#525252]">
            Escolha um modelo pronto em acabamento exclusivo {UNIFIED_FINISH},
            selecione a medida desejada e peça direto pelo WhatsApp.
          </p>
        </div>

        {/* Clickable interactive category filter tabs */}
        <div
          role="tablist"
          aria-label="Filtrar galeria de artes prontas por categoria"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[42px] border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] ${
                  isActive
                    ? 'border-[#171717] bg-[#171717] text-[#F8F7F4]'
                    : 'border-[#E5E3DC] bg-[#FFFFFF] text-[#525252] hover:border-[#171717]/40 hover:text-[#171717]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-xs text-[#57534E] tabular-nums">
          {filteredItems.length}{' '}
          {filteredItems.length === 1
            ? 'modelo em destaque'
            : 'modelos em destaque'}
        </p>

        {/* Responsive gallery grid with inline size & price selectors */}
        <div className="mt-5 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <PhotoProductCard
              key={item.id}
              title={item.title}
              image={item.image}
              alt={item.alt}
              kicker={`${item.categoryLabel} · Borda Infinita`}
              description={item.description}
              orderSubject={`Modelo "${item.title}" (${item.categoryLabel})`}
              buttonLabel="Encomendar no WhatsApp"
              objectPosition={item.objectPosition}
              surface="white"
            />
          ))}
        </div>

        {/* Interactive dropdown catalog request for Ready Art Gallery */}
        <CatalogRequestBar
          id="ready-catalog-select"
          heading="Quer ver mais modelos da Galeria Pronta?"
          description="Escolha a categoria abaixo para receber opções reais no WhatsApp:"
          selectLabel="Selecionar categoria da galeria"
          options={READY_CATALOG_OPTIONS}
          syncedValue={syncedDropdownCategory}
          buttonLabel="Receber catálogo dessa categoria no WhatsApp"
          messagePrefix="Olá! Gostaria de ver mais modelos de quadros da categoria: "
          surface="white"
        />
      </div>
    </section>
  );
}

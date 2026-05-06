import { property } from "@/app/config/property"

export function LocationMap() {
  const embedSrc = `https://maps.google.com/maps?q=${property.map.query}&output=embed&z=14&hl=pl`

  return (
    <section className="py-32 md:py-48 px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <p className="text-amber text-[0.65rem] tracking-[0.3em] uppercase mb-4 font-medium">
            Dojazd
          </p>
          <h2
            className="text-cream font-bold tracking-tight leading-none"
            style={{ fontSize: "clamp(2.4rem, 4vw, 4.5rem)" }}
          >
            Gdzie nas znajdziesz.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {/* Map */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden border border-cream/10 bg-card min-h-[380px]">
            <iframe
              title="Lokalizacja domku"
              src={embedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 380, filter: "invert(0.92) hue-rotate(180deg) saturate(0.75)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Info card */}
          <div className="bg-card rounded-3xl border border-cream/10 p-8 md:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sage text-[0.6rem] tracking-[0.22em] uppercase font-medium mb-2">
                  Adres
                </p>
                <p className="text-cream font-semibold text-lg leading-snug">
                  {property.map.address}
                </p>
                <p className="text-sage text-sm mt-1">{property.map.region}</p>
              </div>

              <div className="w-full h-px bg-cream/10" />

              <div>
                <p className="text-sage text-[0.6rem] tracking-[0.22em] uppercase font-medium mb-2">
                  Kontakt
                </p>
                <div className="flex flex-col gap-1">
                  {property.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-cream text-sm hover:text-amber transition-colors duration-200"
                    >
                      {phone}
                    </a>
                  ))}
                  <a
                    href={`mailto:${property.contact.email}`}
                    className="text-cream text-sm hover:text-amber transition-colors duration-200 mt-0.5"
                  >
                    {property.contact.email}
                  </a>
                </div>
              </div>

              <div className="w-full h-px bg-cream/10" />

              <div>
                <p className="text-sage text-[0.6rem] tracking-[0.22em] uppercase font-medium mb-2">
                  Odległości
                </p>
                <p className="text-cream/70 text-sm leading-relaxed">
                  {property.distanceToLake} do jeziora
                </p>
              </div>
            </div>

            <a
              href={property.map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-amber text-forest font-semibold py-4 rounded-2xl text-base transition-all duration-300 hover:bg-amber/88 hover:scale-[1.01] text-center"
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.159.69.159 1.006 0Z"
                />
              </svg>
              Jak dojechać
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

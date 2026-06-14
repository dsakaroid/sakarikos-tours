interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  rating: number;
}

interface TestimonialsContent {
  sectionBadge: string;
  sectionTitle: string;
  items: TestimonialItem[];
}

export default function Testimonials({ content }: { content: TestimonialsContent }) {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">{content.sectionBadge}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            {content.sectionTitle}
          </h2>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.items.map((item) => (
            <div key={item.name} className="testimonial-card">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#FFFFFF]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p className="text-[#888888] text-sm leading-relaxed mb-8 relative z-10">
                {item.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-[#1C1C1C] pt-5">
                <div className="w-10 h-10 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 flex items-center justify-center">
                  <span className="text-[#FFFFFF] font-semibold text-sm">
                    {item.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{item.name}</div>
                  <div className="text-[#555555] text-xs">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

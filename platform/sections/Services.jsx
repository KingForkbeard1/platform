export default function Services() {
  const items = [
    { title: 'Graphic Design', desc: 'Creative logos, posters and branding.' },
    { title: 'Photography', desc: 'Stunning visuals and memories captured.' },
    { title: 'Fashion Design', desc: 'Custom outfits tailored to perfection.' }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <div key={i} className="p-6 rounded-xl shadow hover:shadow-lg bg-white transition-all">
              <h3 className="text-2xl font-semibold text-amber-600">{item.title}</h3>
              <p className="mt-2 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
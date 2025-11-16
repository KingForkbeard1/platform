export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-8">Contact Us</h2>
        <form className="grid gap-4 max-w-xl">
          <input type="text" placeholder="Your Name" className="p-3 border rounded" />
          <input type="email" placeholder="Your Email" className="p-3 border rounded" />
          <textarea placeholder="Message" rows="5" className="p-3 border rounded"></textarea>
          <button className="px-6 py-3 bg-amber-500 text-white rounded">Send Message</button>
        </form>
      </div>
    </section>
  );
}
export default function KlarTekLandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-6">
          <h1 className="text-2xl font-bold text-indigo-600">KlarTek</h1>
          <nav className="space-x-6 hidden md:flex">
            <a href="#tjenester" className="hover:text-indigo-600">Tjenester</a>
            <a href="#omoss" className="hover:text-indigo-600">Om oss</a>
            <a href="#kontakt" className="hover:text-indigo-600">Kontakt</a>
          </nav>
        </div>
      </header>

      <section className="text-center py-24 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white">
        <h2 className="text-5xl font-bold mb-4">Ta bedriften din til neste nivå med AI</h2>
        <p className="max-w-2xl mx-auto text-lg opacity-90 mb-8">
          KlarTek hjelper bedrifter med å ta i bruk kunstig intelligens. Vi utvikler
          chatbotter, AI-telefonsvarere og smarte AI-assistenter for e-post og kalender —
          alt under vårt eget KlarTek AI-system.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#kontakt" className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-full hover:bg-indigo-100 transition">
            Kom i gang i dag
          </a>
          <a href="#bookmote" className="bg-transparent border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white hover:text-indigo-700 transition">
            Book et møte
          </a>
        </div>
      </section>

      {/* Tjenester */}
      <section id="tjenester" className="py-24 max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">Våre tjenester</h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
            <h4 className="text-xl font-semibold mb-4">AI Chatbot</h4>
            <p className="text-gray-600 mb-4">
              Vi lager tilpassede chatbotter som gir kundene dine svar 24/7.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
            <h4 className="text-xl font-semibold mb-4">AI Telefonsvarer</h4>
            <p className="text-gray-600 mb-4">
              En intelligent telefonsvarer som kan svare, forstå og rute samtaler automatisk.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
            <h4 className="text-xl font-semibold mb-4">AI Inbox & Kalender</h4>
            <p className="text-gray-600 mb-4">
              La AI håndtere e-poster og møter for deg. Effektiv administrasjon og smartere planlegging.
            </p>
          </div>
        </div>
      </section>

      {/* Om oss */}
      <section id="omoss" className="bg-gray-100 py-24">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h3 className="text-3xl font-bold mb-6">Om KlarTek</h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            KlarTek ble startet for å hjelpe bedrifter å utnytte AI-teknologi på en praktisk og effektiv måte.
            Vi tror at fremtidens selskaper er de som forstår hvordan AI kan skape verdi – og vi gjør den reisen enkel for deg.
          </p>
        </div>
      </section>

      {/* Book et møte */}
      <section id="bookmote" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h3 className="text-3xl font-bold mb-6">Book et møte</h3>
          <p className="text-gray-700 mb-8 text-lg">
            Velg et tidspunkt som passer for deg, og ta en prat med oss om hvordan AI kan hjelpe din bedrift.
          </p>
          <div className="flex justify-center">
            <iframe
              src="https://calendly.com/noah-lie-rudolfsen/30min"
              className="w-full max-w-2xl h-[600px] border rounded-2xl shadow-lg"
              allowFullScreen
              title="Book møte med KlarTek"
            ></iframe>
          </div>
          <p className="text-green-700 bg-green-50 border border-green-200 rounded-xl p-4 mt-8 max-w-2xl mx-auto">
            ✉️ Du får automatisk en bekreftelses-e-post fra <strong>KlarTek</strong> når møtet er booket.
          </p>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="py-24 max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-8">Kontakt oss</h3>
        <p className="text-gray-700 mb-6">
          Klar til å skalere bedriften din med AI? Ta kontakt i dag for en uforpliktende prat.
        </p>
        <a href="mailto:kontakt@klartek.ai" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition">
          kontakt@klartek.ai
        </a>
      </section>

      <footer className="text-center py-8 text-gray-500 border-t">
        © {new Date().getFullYear()} KlarTek. Alle rettigheter forbeholdt.
      </footer>
    </div>
  );
}

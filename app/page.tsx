import UrlShortenerForm from "@/components/url-shortener-form";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] p-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="relative z-10 w-full flex justify-center">
        <UrlShortenerForm />
      </div>

      <footer className="absolute bottom-4 text-center text-xs text-slate-500">
        <p>Shorten your URLs efficiently and safely.</p>
      </footer>
    </main>
  );
}

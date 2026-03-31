"use client";

export default function FondoAnimado() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Blobs difuminados */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-blob delay-2000" />
      <div className="absolute -bottom-20 left-40 w-80 h-80 bg-pink-300/30 rounded-full blur-3xl animate-blob delay-4000" />
      <div className="absolute bottom-40 right-10 w-64 h-64 bg-indigo-300/30 rounded-full blur-3xl animate-blob delay-6000" />

      {/* Formas geométricas */}
      <div className="absolute top-1/4 left-1/3 w-16 h-16 border-4 border-blue-400/40 rotate-45 animate-float" />
      <div className="absolute top-2/3 right-1/4 w-20 h-20 border-4 border-purple-400/40 rounded-full animate-float delay-2000" />
      <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-gradient-to-br from-blue-400/30 to-purple-400/30 animate-float delay-4000" />
      <div className="absolute top-1/2 right-1/3 w-14 h-14 border-4 border-pink-400/40 animate-float delay-3000" />
    </div>
  );
}

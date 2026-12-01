import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-forest pt-24 text-ivory">
      <div className="container-x text-center">
        <p className="eyebrow text-bronze">404</p>
        <h1 className="mt-5 text-5xl md:text-7xl">Stranica nije pronađena</h1>
        <p className="mt-3 font-display text-2xl text-ivory/60 md:text-3xl">Page not found · Seite nicht gefunden · Страница не найдена</p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Početna strana
          </Link>
          <Link href="/en" className="btn btn-outline-light">
            Home page
          </Link>
        </div>
      </div>
    </section>
  );
}

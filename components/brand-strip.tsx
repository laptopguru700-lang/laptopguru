import { brands } from "@/lib/site-data";

export function BrandStrip() {
  return (
    <section className="brands-strip" aria-label="Laptop brands we service">
      <div className="container brands-inner">
        <p>BRANDS WE WORK WITH</p>
        <div className="brand-list">
          {brands.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

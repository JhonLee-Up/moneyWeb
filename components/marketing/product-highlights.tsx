type ProductHighlight = {
  title: string;
  description: string;
};

export function ProductHighlights({ items }: { items: ProductHighlight[] }) {
  return (
    <section className="grid gap-5 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="rounded-[1.5rem] border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </section>
  );
}

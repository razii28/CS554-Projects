type SectionProps = {
    title: string;
    children: React.ReactNode;
  };
  
  export function Section({ title, children }: SectionProps) {
    return (
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        {children}
      </section>
    );
  }
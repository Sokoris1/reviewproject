interface PagePlaceholderProps {
  title: string;
  description: string;
}

export const PagePlaceholder = ({ title, description }: PagePlaceholderProps) => {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 py-20 text-center font-comfortaa">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="max-w-lg text-slate-600">{description}</p>
    </section>
  );
};

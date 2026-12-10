type PageHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
};

export default function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <header className="mb-10">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-teal-300/80 uppercase">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-teal-300/80" />
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h1>
      {children && <div className="mt-4 max-w-2xl text-lg text-body">{children}</div>}
    </header>
  );
}

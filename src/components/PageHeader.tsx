import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Breadcrumb[];
}

export function PageHeader({ eyebrow, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-border-subtle bg-[#f9f4ee]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#666666]">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#856323]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#1b1b1b] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">{eyebrow}</p>
        <h1 className="mt-2 max-w-4xl font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#444444]">{description}</p>
      </div>
    </section>
  );
}

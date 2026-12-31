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
    <section className="border-b border-border-subtle bg-[#282828] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-xs text-[#cccccc]">
            <Link href="/" className="hover:text-[#00b965]">
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#00b965]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#ffd857] font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <p className="text-xs font-semibold uppercase tracking-wider text-[#00b965]">{eyebrow}</p>
        <h1 className="mt-2 max-w-4xl font-editorial text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#d9d9d9]">{description}</p>
      </div>
    </section>
  );
}

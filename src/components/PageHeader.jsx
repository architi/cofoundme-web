// Shared page heading: big title with a yellow marker and a small count pill.

const PageHeader = ({ title, count, children }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">
        <span className="-mx-1.5 box-decoration-clone bg-[linear-gradient(transparent_62%,var(--color-accent)_62%,var(--color-accent)_90%,transparent_90%)] px-1.5">
          {title}
        </span>
      </h1>
      {count !== undefined && count !== null && (
        <span
          className="grid h-[30px] min-w-[30px] place-items-center rounded-full bg-secondary px-2.5 text-sm font-bold text-secondary-content"
          aria-label={`${count} total`}
        >
          {count}
        </span>
      )}
    </div>
    {children}
  </div>
);

export default PageHeader;

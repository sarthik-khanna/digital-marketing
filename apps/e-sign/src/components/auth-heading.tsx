interface AuthHeadingProps {
  title: string;
  description: string;
  ref?: React.Ref<HTMLHeadingElement>;
}

/** Centred page title and line under it, above each sign-in form. Focusable so a form switch can move focus here. */
export function AuthHeading({ title, description, ref }: AuthHeadingProps) {
  return (
    <div className="mb-8 text-center">
      <h1 ref={ref} tabIndex={-1} className="text-3xl font-semibold tracking-[-0.02em] outline-none">
        {title}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

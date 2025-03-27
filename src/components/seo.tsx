export function Seo({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <head>
      <title>{title}</title>
      <meta name="description" content={description} />
    </head>
  );
}

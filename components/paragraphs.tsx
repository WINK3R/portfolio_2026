export function Paragraphs({ items }: Readonly<{ items: string[] }>) {
  return (
    <div className="max-w-[68ch] space-y-4 text-pretty text-base leading-7 text-black/75 sm:text-[1.0625rem] sm:leading-8">
      {items.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

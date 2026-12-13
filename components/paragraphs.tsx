/** Affiche en gras les passages écrits entre doubles astérisques. */
function withBold(paragraph: string) {
  return paragraph.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-black">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function Paragraphs({ items }: Readonly<{ items: string[] }>) {
  return (
    <div className="max-w-[68ch] space-y-4 text-pretty text-base leading-7 text-black/75 sm:text-[1.0625rem] sm:leading-8">
      {items.map((paragraph, index) => (
        <p key={index}>{withBold(paragraph)}</p>
      ))}
    </div>
  );
}

/** Shows the words written between asterisks as underlined key words. */
export default function Underlined({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 ? (
          <u key={i} className="font-semibold decoration-indigo-500 decoration-2 underline-offset-2">
            {part}
          </u>
        ) : (
          part
        ),
      )}
    </>
  );
}

import Link from "next/link";

/**
 * The line at the top of a Polish legal page: this is a translation to read,
 * and the English page is the one that binds. Links to it by name, so a
 * reader who needs the binding text is one tap away from it.
 */
export function TranslationNote({
  englishPath,
  englishTitle,
  extra,
}: {
  englishPath: string;
  englishTitle: string;
  extra?: string;
}) {
  return (
    <p className="border-rule-strong text-ink-2 measure mt-6 border-l-2 pl-4 text-sm leading-relaxed">
      To tłumaczenie dla wygody czytelników. Wiążąca jest wersja angielska:{" "}
      <Link href={englishPath} hrefLang="en" className="text-ink underline">
        <span lang="en">{englishTitle}</span>
      </Link>
      .{extra ? ` ${extra}` : ""}
    </p>
  );
}

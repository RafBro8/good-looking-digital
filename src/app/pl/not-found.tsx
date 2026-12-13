import { NotFoundView } from "@/components/NotFoundView";

/**
 * An unknown address under /pl, rendered in Polish on the server. Reached
 * through notFound() in the Polish pages, which is why their dynamicParams is
 * true. The <title> ("404") comes from their generateMetadata.
 */
export default function PolishNotFound() {
  return <NotFoundView locale="pl" />;
}

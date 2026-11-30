import Link from "next/link";
import { ui } from "@/content/ui";

export default function NotFound() {
  return (
    <section style={{ minHeight: "80vh", display: "grid", placeContent: "center", justifyItems: "center", gap: 28, padding: "var(--pad)", textAlign: "center" }}>
      <h1 className="h2">{ui.notFoundTitle}</h1>
      <Link className="btn btn-ghost" href="/">{ui.notFoundCta}</Link>
    </section>
  );
}

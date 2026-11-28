import { Container, Main, PageHeader } from "./frame";

export function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  // Shrink only when one word is wider than the mobile measure.
  const compactTitle = title.split(/\s+/).some((word) => word.length > 18);
  return (
    <Main>
      <Container className={`${compactTitle ? "legal-page " : ""}py-12 md:py-16`}>
        <PageHeader title={title} />
        <div className="prose-legal mt-8 max-w-3xl text-[15px]">{children}</div>
      </Container>
    </Main>
  );
}

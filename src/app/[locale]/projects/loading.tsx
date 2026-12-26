import { Container } from "@abelardo-salazar/core-ui-design-system";

export default function ProjectsLoading() {
  return (
    <div className="min-h-screen bg-base-100 pt-8" aria-busy="true">
      <Container size="md" className="py-24">
        <div className="flex flex-col gap-8 animate-pulse motion-reduce:animate-none">
          <div className="space-y-4">
            <div className="h-10 w-64 rounded-lg bg-base-content/10" />
            <div className="h-5 w-full max-w-xl rounded-lg bg-base-content/10" />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="h-10 w-full md:w-72 rounded-lg bg-base-content/10" />
            <div className="h-10 w-full md:w-64 rounded-lg bg-base-content/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-base-content/10 overflow-hidden"
              >
                <div className="aspect-video w-full bg-base-content/10" />
                <div className="p-6 space-y-4">
                  <div className="h-4 w-16 rounded bg-base-content/10" />
                  <div className="h-6 w-3/4 rounded bg-base-content/10" />
                  <div className="h-4 w-full rounded bg-base-content/10" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-14 rounded-full bg-base-content/10" />
                    <div className="h-6 w-16 rounded-full bg-base-content/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

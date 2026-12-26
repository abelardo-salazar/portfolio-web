import { Container } from "@abelardo-salazar/core-ui-design-system";

export default function ProjectDetailLoading() {
  return (
    <div className="min-h-screen pt-32 pb-20" aria-busy="true">
      <Container size="md">
        <div className="space-y-8 animate-pulse motion-reduce:animate-none">
          <div className="h-4 w-36 rounded bg-base-content/10" />

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="h-7 w-16 rounded-full bg-base-content/10" />
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-lg bg-base-content/10" />
                <div className="h-10 w-32 rounded-lg bg-base-content/10" />
              </div>
            </div>
            <div className="h-14 w-2/3 rounded-lg bg-base-content/10" />
          </div>

          <div className="aspect-video w-full rounded-2xl bg-base-content/10" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-4">
            <div className="md:col-span-2 space-y-4">
              <div className="h-6 w-32 rounded bg-base-content/10" />
              <div className="h-4 w-full rounded bg-base-content/10" />
              <div className="h-4 w-5/6 rounded bg-base-content/10" />
              <div className="h-4 w-4/6 rounded bg-base-content/10" />
            </div>
            <div className="h-48 rounded-2xl bg-base-content/10" />
          </div>
        </div>
      </Container>
    </div>
  );
}

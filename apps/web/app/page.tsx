import Link from "next/link";
import { MountedBadge } from "@/components/mounted-badge";
import { SectionTitle } from "@/components/section-title";
import { Button } from "@repo/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@repo/ui/card";
import { Input } from "@repo/ui/input";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-16 md:px-10 lg:py-24">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border bg-muted px-3 py-1 text-sm text-muted-foreground">
            Tailwind CSS + shadcn/ui inside a Turborepo workspace
          </div>
          <SectionTitle
            className="max-w-3xl"
            title="Your `web` app is ready with local folders plus reusable shared packages."
            description="`apps/web/components`, `apps/web/hooks`, `apps/web/lib`, and `apps/web/fonts` now exist and are connected to workspace packages so future apps like `shop` can reuse the same building blocks."
          />
          <MountedBadge />
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="https://ui.shadcn.com/docs" target="_blank" rel="noreferrer">
                View shadcn/ui docs
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="https://tailwindcss.com/docs" target="_blank" rel="noreferrer">
                Browse Tailwind docs
              </Link>
            </Button>
          </div>
        </div>

        <Card className="border-border/70 shadow-lg shadow-black/5">
          <CardHeader>
            <CardTitle>Starter form</CardTitle>
            <CardDescription>
              This uses shared shadcn-style `Button`, `Input`, and `Card` components from
              `@repo/ui`.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="project-name">
                Project name
              </label>
              <Input id="project-name" placeholder="My next feature" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="team-email">
                Team email
              </label>
              <Input id="team-email" type="email" placeholder="team@example.com" />
            </div>
          </CardContent>
          <CardFooter className="flex gap-3">
            <Button className="w-full">Continue</Button>
            <Button className="w-full" variant="secondary">
              Save draft
            </Button>
          </CardFooter>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Tailwind wired",
            description:
              "Utility classes are enabled in the app and also scan the shared `packages/ui` source.",
          },
          {
            title: "Shared UI package",
            description:
              "Reusable shadcn-style components stay in `@repo/ui` and are transpiled by Next.js.",
          },
          {
            title: "Ready to extend",
            description:
              "You can now add more shadcn-style components in the workspace without changing the styling foundation.",
          },
        ].map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </main>
  );
}

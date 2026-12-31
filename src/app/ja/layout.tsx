import { SiteLayout } from "@/components/site-layout";
import { baseMetadata } from "@/lib/metadata";
export const metadata = baseMetadata;
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f6" },
    { media: "(prefers-color-scheme: dark)", color: "#111213" },
  ],
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ja">{children}</SiteLayout>;
}

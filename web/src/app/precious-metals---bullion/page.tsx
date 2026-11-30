import type { Metadata } from "next";
import ServicePage from "@/components/service/ServicePage";
import { servicePages } from "@/lib/content/services";

const page = servicePages.find((p) => p.slug === "precious-metals---bullion")!;

export const metadata: Metadata = { title: page.title, description: page.description };

export default function Page() {
  return <ServicePage page={page} />;
}

import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/portfolio/ServicePage";
import { serviceHead } from "@/lib/service-meta";
import { SERVICE_PAGES } from "@/data/services";

const service = SERVICE_PAGES.find((item) => item.slug === "brand-identity-design")!;

export const Route = createFileRoute("/brand-identity-design")({
  head: () => serviceHead(service),
  component: () => <ServicePage service={service} />,
});

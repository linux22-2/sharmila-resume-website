import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

enum ProService {
  YES = 1,
  NO = 0,
}
interface ServiceProps {
  title: string;
  pro: ProService;
  description: string;
}
const serviceList: ServiceProps[] = [
  {
    title: "Full-Stack Integration",
    description:
      "Bridging intuitive user interfaces with robust backend architectures for complete, end-to-end web solutions.",
    pro: 0,
  },
  {
    title: "Authentication & Security",
    description:
      "Implementing token-based login flows, data encryption, and input validation to protect user information.",
    pro: 0,
  },
  {
    title: "Automated Testing",
    description: "Writing unit and integration tests to catch edge cases early and keep features stable.",
    pro: 0,
  },
  {
    title: "AI & Cloud Integration",
    description: "Connecting modern cloud storage and intelligent APIs to add smart capabilities to everyday apps.",
    pro: 1,
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        Engineering Mindset
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        Built for Real-World Impact
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        Combining academic foundations in computer science with hands-on project execution to build reliable applications.
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 w-full lg:w-[60%] mx-auto">
        {serviceList.map(({ title, description, pro }) => (
          <Card
            key={title}
            className="bg-muted/60 dark:bg-card h-full relative"
          >
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <Badge
              data-pro={ProService.YES === pro}
              variant="secondary"
              className="absolute -top-2 -right-3 data-[pro=false]:hidden"
            >
              PRO
            </Badge>
          </Card>
        ))}
      </div>
    </section>
  );
};

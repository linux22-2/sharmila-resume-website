import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface BenefitsProps {
  icon: string;
  title: string;
  description: string;
}

const benefitList: BenefitsProps[] = [
  {
    icon: "Blocks",
    title: "Java",
    description:
      "Java boot is the industry standard for handling backend logic, user authentication, and database connections.",
  },
  {
    icon: "LineChart",
    title: "Javascript",
    description:
      "Adds features like dark/light mode toggles, animated skill bars, filterable project galleries, and interactive contact forms.",
  },
  {
    icon: "Wallet",
    title: "Python",
    description:
      "Flask and FastAPI are lightweight choices if you want a personal site with a working contact form, analytics, or a simple API.",
  },
  {
    icon: "Sparkle",
    title: "SQL",
    description:
      "SQL (Structured Query Language) used to store, query, and update data inside a relational database (such as PostgreSQL, MySQL, or SQLite).",
  },
];

export const BenefitsSection = () => {
  return (
    <section id="benefits" className="container py-24 sm:py-32">
      <div className="grid lg:grid-cols-2 place-items-center lg:gap-24">
        <div>
          <h2 className="text-lg text-primary mb-2 tracking-wider">Benefits</h2>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Major Skills I Acquired in My Career Journey
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            I have acquired a diverse set of skills throughout my college, including proficiency in Java, JavaScript, Python, and SQL.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 w-full">
          {benefitList.map(({ icon, title, description }, index) => (
            <Card
              key={title}
              className="bg-muted/50 dark:bg-card hover:bg-background transition-all delay-75 group/number"
            >
              <CardHeader>
                <div className="flex justify-between">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={32}
                    color="hsl(var(--primary))"
                    className="mb-6 text-primary"
                  />
                  <span className="text-5xl text-muted-foreground/15 font-medium transition-all delay-75 group-hover/number:text-muted-foreground/30">
                    0{index + 1}
                  </span>
                </div>

                <CardTitle>{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

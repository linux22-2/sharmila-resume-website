import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface FeaturesProps {
  icon: string;
  title: string;
  description: string;
}

const featureList: FeaturesProps[] = [
  {
    icon: "TabletSmartphone",
    title: "Mobile Friendly",
    description:
      "Mobile-friendly responsive webpages automatically adjust their layout, images, and text sizes to look great on any device screen.",
  },
  {
    icon: "BadgeCheck",
    title: "Strong Codes",
    description:
      "Strong enterprise programming languages like Java or Python enforce strict types and clear architecture.",
  },
  {
    icon: "Goal",
    title: "Time management",
    description:
      "Effective time management helps teams prioritize daily tasks, avoid delays, and consistently deliver projects on schedule.",
  },
  {
    icon: "PictureInPicture",
    title: "Deployment",
    description:
      "Smooth deployment and disciplined time management help teams release updates reliably and complete tasks on schedule.",
  },
  {
    icon: "MousePointerClick",
    title: "Standard Software",
    description:
      "Interactive software responds smoothly to user actions, making everyday digital tasks intuitive, engaging, and effortless.",
  },
  {
    icon: "Newspaper",
    title: "Reports",
    description:
      "Centralized logs and clear report management help teams track issues, audit activity, and improve reliability.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        My Specialties
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        What Makes Me Different from Others
      </h2>

      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        I am a highly skilled and versatile web developer with expertise in both front-end and back-end development and version control using git and git-hub.
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureList.map(({ icon, title, description }) => (
          <div key={title}>
            <Card className="h-full bg-background border-0 shadow-none">
              <CardHeader className="flex justify-center items-center">
                <div className="bg-primary/20 p-2 rounded-full ring-8 ring-primary/10 mb-4">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={24}
                    color="hsl(var(--primary))"
                    className="text-primary"
                  />
                </div>

                <CardTitle>{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground text-center">
                {description}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};

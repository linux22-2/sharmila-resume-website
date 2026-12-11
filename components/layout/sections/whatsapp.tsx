import WhatsAppIcon from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const CommunitySection = () => {
  return (
    <section id="community" className="py-12 ">
      <hr className="border-secondary" />
      <div className="container py-20 sm:py-20">
        <div className="lg:w-[60%] mx-auto">
          <Card className="bg-background border-none shadow-none text-center flex flex-col items-center justify-center">
            <CardHeader>
              <CardTitle className="text-4xl md:text-5xl font-bold flex flex-col items-center">
                <WhatsAppIcon />
                <div>
                  Ready to join in
                  <span className="text-transparent pl-2 bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text">
                    What's app?
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="lg:w-[80%] text-xl text-muted-foreground">
              Let's connect on WhatsApp to discuss software development roles, 
              full-stack projects, or professional collaborations—always open to new opportunities! 🚀
            </CardContent>

            <CardFooter>
              <Button asChild>
                <a
    href="https://wa.me/916381608560?text=Hi%20Sharmila%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect."
    target="_blank"
    rel="noopener noreferrer"
  >
                  Join What's App
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      <hr className="border-secondary" />
    </section>
  );
};

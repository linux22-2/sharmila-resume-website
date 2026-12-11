import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "What roles are you looking for, and are you open to relocation?",
    answer: "I am a 2026 B.E. Computer Science and Engineering graduate from Panimalar Engineering College, Chennai, actively seeking entry-level opportunities in Frontend Development, Java Web Development, or Software Engineering. I am open to relocating for the right role.",
    value: "item-1",
  },
  {
    question: "What is your core technical stack?",
    answer:
      "I am proficient in HTML, CSS, JavaScript, and TypeScript. I have experience with React, Next.js, and various frontend libraries and frameworks.",
    value: "item-2",
  },
  {
    question:
      "Do you have practical internship experience?",
    answer:
      "Yes. I completed two Web Development internships—at Apex Planet Software Pvt. Ltd. (June–July 2025), where I built responsive web apps using DOM manipulation, API integration, and cross-browser testing, and at Pantech eLearning (June 2024), focusing on frontend page structure and client-side interactivity. I also completed the ServiceNow University Virtual Internship and earned a ServiceNow Micro-Certification.",
    value: "item-3",
  },
  {
    question: "What are your standout projects?",
    answer: "Smart Neural Detection of Hate Speech in Cyberbullying: A full-stack web application built with HTML, CSS, Java, JSP, Servlets, MySQL, and NLP/ML classification models to detect hate speech in social media text.",
    value: "item-4",
  },
  {
    question:
      "How can recruiters or collaborators contact you?",
    answer: "You can reach me directly by email at sharmilasivakumar714@gmail.com or by phone at 6381608560. You can also review my code on GitHub (github.com/Sharmila-Sivakumar) or connect with me on LinkedIn (linkedin.com/in/sharmila-s-b65962253).",
    value: "item-5",
  },
];

export const FAQSection = () => {
  return (
    <section id="faq" className="container md:w-[700px] py-24 sm:py-32">
      <div className="text-center mb-8">
        <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
          FAQS
        </h2>

        <h2 className="text-3xl md:text-4xl text-center font-bold">
          Common Questions
        </h2>
      </div>

      <Accordion type="single" collapsible className="AccordionRoot">
        {FAQList.map(({ question, answer, value }) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>

            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

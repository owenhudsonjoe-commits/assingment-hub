import { motion } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Yeh platform kaise kaam karta hai?",
    questionEn: "How does this platform work?",
    answer: "Pehle deposit karein, phir AI-generated assignments milenge. Har assignment complete karke submit karein aur roz paise kamayein. Bohot simple hai!",
    answerEn: "First deposit, then receive AI-generated assignments. Complete and submit each assignment daily to earn money. Very simple!"
  },
  {
    question: "Mujhe kitni der mein paise milenge?",
    questionEn: "How soon will I receive my money?",
    answer: "Assignment approve hone ke baad aapka balance update ho jata hai. Withdrawal request karne par sirf 5 se 10 minute mein aapke account mein paise aa jayenge.",
    answerEn: "Your balance updates after assignment approval. After withdrawal request, money reaches your account in just 5 to 10 minutes."
  },
  {
    question: "Kya yeh platform trusted hai?",
    questionEn: "Is this platform trustworthy?",
    answer: "Bilkul! 15,000+ users hamari community ka hissa hain aur roz paise kama rahe hain. Hamare paas 100% payment track record hai.",
    answerEn: "Absolutely! 15,000+ users are part of our community and earning daily. We have 100% payment track record."
  },
  {
    question: "Minimum kitna deposit karna hoga?",
    questionEn: "What is the minimum deposit?",
    answer: "Minimum deposit sirf Rs 500 hai. Jitna zyada deposit, utni zyada daily earning potential.",
    answerEn: "Minimum deposit is only Rs 500. Higher deposit means higher daily earning potential."
  },
  {
    question: "Agar assignment time pe submit na kar sakoon?",
    questionEn: "What if I can't submit assignment on time?",
    answer: "Har assignment ka deadline hota hai. Agar miss ho jaye toh us din ki earning nahi milegi, lekin agle din naya assignment mil jayega.",
    answerEn: "Each assignment has a deadline. Missing it means no earning for that day, but you'll get a new assignment next day."
  },
  {
    question: "Kya mobile se kaam kar sakte hain?",
    questionEn: "Can I work from mobile?",
    answer: "Ji haan! Hamara platform mobile-friendly hai. Aap apne phone se bhi assignments complete kar sakte hain.",
    answerEn: "Yes! Our platform is mobile-friendly. You can complete assignments from your phone too."
  },
  {
    question: "Referral bonus kaise milta hai?",
    questionEn: "How do I get referral bonus?",
    answer: "Apna referral code dost ko share karein. Jab woh join karein aur pehla deposit karein, aapko bonus milega!",
    answerEn: "Share your referral code with friends. When they join and make first deposit, you get bonus!"
  },
];

export const FAQSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-16"
    >
      <div className="text-center mb-12">
        <span className="text-primary text-sm font-semibold uppercase tracking-wider">FAQ</span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
          Aksar Poochay Jane Wale <span className="text-primary">Sawalat</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Frequently Asked Questions - Har sawaal ka jawab yahan milega
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <AccordionItem 
                value={`item-${index}`}
                className="glass rounded-xl border border-border/50 px-6 overflow-hidden"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-start gap-3 text-left">
                    <HelpCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-foreground">{faq.question}</p>
                      <p className="text-sm text-muted-foreground">{faq.questionEn}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pl-8">
                  <p className="text-foreground mb-2">{faq.answer}</p>
                  <p className="text-sm text-muted-foreground italic">{faq.answerEn}</p>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </motion.div>
  );
};

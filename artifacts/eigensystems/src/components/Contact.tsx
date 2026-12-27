import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { CheckCircle2, Mail } from "lucide-react";

const CONTACT_EMAIL = "info@eigensystems.com.au";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const subject = encodeURIComponent(`Enquiry from ${values.name} - ${values.company}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\n\n${values.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setIsSuccess(true);
  }

  return (
    <section id="contact" className="py-32 bg-card border-t border-border">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Initiate Dialogue.</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Discuss your most complex engineering challenges directly with our senior architects. No intermediaries.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-white mb-1">Headquarters</h3>
                <p className="text-muted-foreground">Sydney &amp; Brisbane, Australia</p>
              </div>
              <div>
                <h3 className="font-medium text-white mb-1">Global Agents</h3>
                <p className="text-muted-foreground">Europe &amp; United Kingdom<br/>India &nbsp;·&nbsp; Japan</p>
              </div>
              <div>
                <h3 className="font-medium text-white mb-1">Email</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border p-8 rounded-xl relative overflow-hidden">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-background flex flex-col items-center justify-center p-8 text-center z-10"
              >
                <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
                <h3 className="text-2xl font-bold mb-2">Transmission Received</h3>
                <p className="text-muted-foreground">Your email client has opened with your enquiry pre-filled. An engineering partner will respond within 24 hours.</p>
                <Button className="mt-8" variant="outline" onClick={() => { setIsSuccess(false); form.reset(); }}>
                  Send Another Message
                </Button>
              </motion.div>
            ) : null}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} className="bg-card" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization</FormLabel>
                      <FormControl>
                        <Input placeholder="Acme Corp" {...field} className="bg-card" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Corporate Email</FormLabel>
                      <FormControl>
                        <Input placeholder="jane@acme.com" {...field} className="bg-card" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Brief</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe the scope and technical constraints..."
                          className="min-h-[120px] bg-card"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-primary text-background hover:bg-primary/90 font-semibold" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Transmitting..." : "Submit Inquiry"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}

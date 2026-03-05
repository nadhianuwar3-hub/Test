import { PageWrapper } from "@/components/ui/PageWrapper";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import { useSubmitContact } from "@/hooks/use-contact";
import { z } from "zod";
import { useState } from "react";

type ContactFormData = z.infer<typeof api.contact.create.input>;

export default function Contact() {
  const { mutate, isPending } = useSubmitContact();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: { name: "", email: "", message: "" }
  });

  const onSubmit = (data: ContactFormData) => {
    setSubmitError(null);
    mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      },
      onError: (err) => {
        setSubmitError(err.message);
      }
    });
  };

  return (
    <PageWrapper>
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 lg:grid-cols-2 gap-16 min-h-[70vh] items-center">
        <motion.div variants={fadeInUp}>
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Say <br/>Hello.
          </h1>
          <p className="text-xl text-muted-foreground max-w-md">
            Looking to start a new project or just want to say hi? We'd love to hear from you.
          </p>
          
          <div className="mt-16 space-y-6 text-lg">
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Email</p>
              <a href="mailto:hello@studio.com" className="font-medium hover:text-muted-foreground transition-colors">hello@studio.com</a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Location</p>
              <p className="font-medium">123 Creative St.<br/>New York, NY 10001</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="bg-card/30 p-8 md:p-12 rounded-3xl border border-border/50">
          {isSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-20 h-20 bg-foreground text-background rounded-full flex items-center justify-center mb-6 text-3xl">✓</div>
              <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Message Sent</h3>
              <p className="text-muted-foreground">Thank you for reaching out. We'll get back to you shortly.</p>
              <button onClick={() => setIsSuccess(false)} className="mt-8 text-sm uppercase tracking-wider hover:text-muted-foreground">Send another</button>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {submitError && (
                <div className="p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-xl text-sm">
                  {submitError}
                </div>
              )}
              
              <div className="relative">
                <input 
                  {...form.register("name")}
                  id="name"
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-border/50 py-4 px-2 text-lg focus:outline-none focus:border-foreground transition-colors placeholder-transparent"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-2 top-4 text-muted-foreground transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-foreground peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-xs"
                >
                  Your Name
                </label>
                {form.formState.errors.name && <p className="text-destructive text-sm mt-2">{form.formState.errors.name.message}</p>}
              </div>

              <div className="relative">
                <input 
                  {...form.register("email")}
                  id="email"
                  type="email"
                  placeholder=" "
                  className="peer w-full bg-transparent border-b-2 border-border/50 py-4 px-2 text-lg focus:outline-none focus:border-foreground transition-colors placeholder-transparent"
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-2 top-4 text-muted-foreground transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-foreground peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-xs"
                >
                  Email Address
                </label>
                {form.formState.errors.email && <p className="text-destructive text-sm mt-2">{form.formState.errors.email.message}</p>}
              </div>

              <div className="relative">
                <textarea 
                  {...form.register("message")}
                  id="message"
                  placeholder=" "
                  rows={4}
                  className="peer w-full bg-transparent border-b-2 border-border/50 py-4 px-2 text-lg focus:outline-none focus:border-foreground transition-colors placeholder-transparent resize-none"
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-2 top-4 text-muted-foreground transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-foreground peer-not-placeholder-shown:-top-3 peer-not-placeholder-shown:text-xs"
                >
                  Project Details
                </label>
                {form.formState.errors.message && <p className="text-destructive text-sm mt-2">{form.formState.errors.message.message}</p>}
              </div>

              <button 
                type="submit"
                disabled={isPending}
                className="w-full py-4 rounded-full bg-foreground text-background font-medium text-lg hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </PageWrapper>
  );
}

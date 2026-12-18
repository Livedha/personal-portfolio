import { Mail, MessageCircle } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <div className="site-container min-h-[70vh] py-14 sm:py-20">
      <SectionTitle
        eyebrow="Contact"
        title="Let's start a conversation"
        description="Have a question, idea, or opportunity? Fill in the form below."
      />

      <div className="grid items-start gap-8 lg:grid-cols-[.7fr_1.3fr]">
        <aside className="space-y-4">
          <div className="surface-card p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
              <Mail size={21} />
            </div>

            <h3 className="mt-4 font-bold">Email</h3>
            <p className="mt-1 text-sm muted">hello@example.com</p>

            <p className="mt-3 text-xs muted">
              Replace this sample address with your own.
            </p>
          </div>

          <div className="surface-card p-5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
              <MessageCircle size={21} />
            </div>

            <h3 className="mt-4 font-bold">Get in touch</h3>

            <p className="mt-1 text-sm muted">
              Try the form to test the validation and success message.
            </p>
          </div>
        </aside>

        <ContactForm />
      </div>
    </div>
  );
}
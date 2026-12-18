import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";

const contactSchema = z.object({
  name: z.string().trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(60, "Name must be 60 characters or fewer."),

  email: z.string().trim()
    .email("Enter a valid email address."),

  subject: z.string().trim()
    .min(3, "Subject must contain at least 3 characters.")
    .max(100, "Subject must be 100 characters or fewer."),

  message: z.string().trim()
    .min(10, "Message must contain at least 10 characters.")
    .max(1000, "Message must be 1000 characters or fewer."),
});

export default function ContactForm() {
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  function onSubmit(data) {
    setSuccess(
      `Thank you, ${data.name}! Your form passed validation. This demo does not send messages to a server.`
    );

    reset();
  }

  const fieldClass = "form-field";
  const errorClass = "mt-1 text-sm text-rose-500";

  return (
    <form
      className="surface-card space-y-5 p-5 sm:p-7"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-600"
        >
          {success}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            className={fieldClass}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p className={errorClass}>{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={fieldClass}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className={errorClass}>{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          className={fieldClass}
          placeholder="What would you like to discuss?"
          aria-invalid={!!errors.subject}
          {...register("subject")}
        />
        {errors.subject && (
          <p className={errorClass}>{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label className="form-label" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          className={`${fieldClass} min-h-36 resize-y`}
          placeholder="Write your message (10–1000 characters)..."
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p className={errorClass}>{errors.message.message}</p>
        )}
      </div>

      <button type="submit" className="primary-button w-full sm:w-auto">
        Send message <Send size={16} />
      </button>

      <p className="text-xs muted">
        Demo only: the form validates locally but does not send emails.
      </p>
    </form>
  );
}
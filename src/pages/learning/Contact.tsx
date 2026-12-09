import { FormEvent, useState } from 'react';
import axios from 'axios';
import { CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';

// Replace with your Formspree form ID to enable live submissions
const FORMSPREE_FORM_ID = 'YOUR_FORMSPREE_FORM_ID';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: 'Course Admissions',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please include at least 15 characters describing how we can help.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNotice('');
    setSubmitError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (FORMSPREE_FORM_ID !== 'YOUR_FORMSPREE_FORM_ID') {
        await axios.post(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
        });
        setSubmittedNotice(
          'Your message has been sent. Our student support team responds within one business day.'
        );
      } else {
        setSubmittedNotice(
          `Message validated for ${form.name.trim()} (${form.topic}). Configure FORMSPREE_FORM_ID in src/pages/learning/Contact.tsx to deliver live emails.`
        );
      }

      setForm({
        name: '',
        email: '',
        topic: 'Course Admissions',
        message: '',
      });
    } catch {
      setSubmitError(
        'Unable to submit the message right now. Please try again or email support@novalearn.edu directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">Student Support & Admissions</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Get in touch with NovaLearn
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Ask about course prerequisites, cohort schedules, team sponsorships, or academic support.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-5">
                <h2 className="text-lg font-bold text-slate-900">Direct channels</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900">Admissions & Advising</p>
                      <p className="text-slate-600">admissions@novalearn.edu</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900">Support Hours</p>
                      <p className="text-slate-600">Monday – Friday, 9:00 AM – 6:00 PM UTC</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-900">Learning Studio</p>
                      <p className="text-slate-600">240 Academic Way, Suite 400 · Remote Cohorts Worldwide</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Validated Message Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Send a message</h2>

                {submittedNotice && (
                  <div
                    role="status"
                    className="mb-6 p-4 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <p>{submittedNotice}</p>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm"
                  >
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Amina Patel"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="amina@example.com"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    >
                      <option value="Course Admissions">Course Admissions & Prerequisites</option>
                      <option value="Technical Support">Student Portal Support</option>
                      <option value="University Partnerships">University & Team Partnerships</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us which track you are exploring or how we can help..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors"
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

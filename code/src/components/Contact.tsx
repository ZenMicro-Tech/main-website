"use client";

import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import { trackFormSubmission, trackContactSubmission } from '@/lib/analytics';
import { contactCta } from '@/lib/content';

type ContactProps = {
  formName?: string;
  source?: string;
  headingLevel?: "h1" | "h2";
};

const Contact = ({
  formName = 'contact_form',
  source = 'contact_form',
  headingLevel: Heading = "h2",
}: ContactProps) => {
  const form = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    // Replace these with your EmailJS credentials
    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'your_service_id';
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'your_template_id';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'your_public_key';

    if (form.current) {
      emailjs.sendForm(serviceID, templateID, form.current, publicKey)
        .then((result) => {
          console.log('SUCCESS!', result.text);
          setMessage('Message sent successfully! We\'ll get back to you soon.');
          
          // Track successful form submission
          trackFormSubmission(formName, true);
          trackContactSubmission(source);
          
          setFormData({
            fullName: '',
            email: '',
            companyName: '',
            message: ''
          });
        }, (error) => {
          console.log('FAILED...', error.text);
          setMessage('Failed to send message. Please try again later.');
          
          // Track failed form submission
          trackFormSubmission(formName, false);
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };
  return (
    <section className="border-t border-line bg-navy-deep">
      <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <Heading className="section-title">{contactCta.title}</Heading>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            {contactCta.description}
          </p>
        </div>
        <form
          ref={form}
          className="flex flex-col gap-5"
          suppressHydrationWarning={true}
          onSubmit={sendEmail}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleInputChange}
                className="field"
                suppressHydrationWarning={true}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                className="field"
                suppressHydrationWarning={true}
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="companyName" className="mb-2 block text-sm font-medium">
              Company name <span className="text-muted">(optional)</span>
            </label>
            <input
              id="companyName"
              type="text"
              name="companyName"
              autoComplete="organization"
              value={formData.companyName}
              onChange={handleInputChange}
              className="field"
              suppressHydrationWarning={true}
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              className="field resize-y"
              placeholder="What are you working on, and where is your delivery platform slowing you down?"
              rows={5}
              suppressHydrationWarning={true}
              required
            />
          </div>

          {message && (
            <div
              role="status"
              className={`rounded-md border p-3 text-sm ${
                message.includes('successfully')
                  ? 'border-green-500/30 bg-green-500/10 text-green-300'
                  : 'border-red-500/30 bg-red-500/10 text-red-300'
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary self-start disabled:cursor-not-allowed disabled:opacity-60"
            suppressHydrationWarning={true}
          >
            {isLoading ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

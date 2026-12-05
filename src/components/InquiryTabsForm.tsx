import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { SAMPLE_PROPERTIES } from '../data/properties';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';

export type InquiryFormMode = 'inquiry' | 'viewing';

interface InquiryTabsFormProps {
  defaultPropertySlug?: string;
  initialMode?: InquiryFormMode;
  compact?: boolean;
  externalModeTrigger?: { mode: InquiryFormMode; nonce: number } | null;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  preferredMethod: 'Phone Call' | 'WhatsApp' | 'Facebook Messenger' | 'Email';
  propertySlug: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  message?: string;
}

export function InquiryTabsForm({
  defaultPropertySlug = '',
  initialMode = 'inquiry',
  compact = false,
  externalModeTrigger = null,
}: InquiryTabsFormProps) {
  const [mode, setMode] = useState<InquiryFormMode>(initialMode);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    mode: InquiryFormMode;
    name: string;
    propertyName: string;
    preferredMethod: string;
    preferredDate?: string;
    preferredTime?: string;
  } | null>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    preferredMethod: 'WhatsApp',
    propertySlug: defaultPropertySlug,
    preferredDate: '',
    preferredTime: 'Morning (9:00 AM – 12:00 PM)',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      propertySlug: defaultPropertySlug,
    }));
  }, [defaultPropertySlug]);

  useEffect(() => {
    if (externalModeTrigger) {
      setMode(externalModeTrigger.mode);
      setSubmittedReceipt(null);
    }
  }, [externalModeTrigger]);

  const selectedProperty = SAMPLE_PROPERTIES.find((p) => p.slug === values.propertySlug);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid contact number (e.g., 0917 000 0123).';
    }

    if (mode === 'viewing' && !values.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred viewing date.';
    }

    if (mode === 'inquiry' && values.message.trim().length < 8) {
      nextErrors.message = 'Please share a brief question or detail about your inquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const propertyLabel = selectedProperty ? selectedProperty.name : 'General Portfolio Inquiry';

    if (mode === 'viewing') {
      trackEvent('schedule_viewing_submit', {
        property_slug: values.propertySlug || 'general',
        property_name: propertyLabel,
        channel: values.preferredMethod,
      });
    } else {
      trackEvent('contact_form_submit', {
        property_slug: values.propertySlug || 'general',
        property_name: propertyLabel,
        channel: values.preferredMethod,
      });
    }

    setSubmittedReceipt({
      mode,
      name: values.fullName.trim(),
      propertyName: propertyLabel,
      preferredMethod: values.preferredMethod,
      preferredDate: mode === 'viewing' ? values.preferredDate : undefined,
      preferredTime: mode === 'viewing' ? values.preferredTime : undefined,
    });
  };

  const handleReset = () => {
    setSubmittedReceipt(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      phone: '',
      preferredDate: '',
      message: '',
    }));
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div
      id="inquiry-section"
      className="rounded-sm border hairline-border bg-[#131316] p-6 sm:p-8"
    >
      {/* Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Contact request type"
        className="grid grid-cols-2 gap-1 rounded-sm border hairline-border bg-[#0A0A0B] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'inquiry'}
          onClick={() => {
            setMode('inquiry');
            setErrors({});
          }}
          className={`min-h-[42px] rounded-sm px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            mode === 'inquiry'
              ? 'bg-[#D4AF6A] text-[#0A0A0B]'
              : 'text-[#A3A098] hover:text-[#F4F2ED]'
          }`}
        >
          Property Inquiry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'viewing'}
          onClick={() => {
            setMode('viewing');
            setErrors({});
          }}
          className={`min-h-[42px] rounded-sm px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            mode === 'viewing'
              ? 'bg-[#D4AF6A] text-[#0A0A0B]'
              : 'text-[#A3A098] hover:text-[#F4F2ED]'
          }`}
        >
          Schedule a Viewing
        </button>
      </div>

      {submittedReceipt ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-sm border hairline-border-gold bg-[#0E0E11] p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF6A]" />
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F4F2ED]">
                {submittedReceipt.mode === 'viewing'
                  ? 'Viewing Request Recorded (Demo)'
                  : 'Inquiry Received (Demo)'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A098]">
                Thank you, <span className="text-[#F4F2ED]">{submittedReceipt.name}</span>. Your{' '}
                {submittedReceipt.mode === 'viewing' ? 'site viewing request' : 'inquiry'} regarding{' '}
                <span className="text-[#F4F2ED]">{submittedReceipt.propertyName}</span> has been
                validated with preferred contact via{' '}
                <span className="text-[#D4AF6A]">{submittedReceipt.preferredMethod}</span>.
              </p>
              {submittedReceipt.preferredDate && (
                <p className="mt-2 text-xs text-[#F4F2ED] tabular-nums">
                  Requested Schedule: {submittedReceipt.preferredDate} ·{' '}
                  {submittedReceipt.preferredTime}
                </p>
              )}
              <p className="mt-4 border-t hairline-border pt-3 text-xs leading-relaxed text-[#A3A098]/85">
                Prototype Notice: Form submission is simulated locally for demonstration. In a live
                deployment, this action delivers notifications directly to the broker’s email and
                CRM workflow.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-sm border hairline-border px-4 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-[#F4F2ED]">
              {mode === 'viewing' ? 'Arrange a Guided Viewing' : 'Request Property Information'}
            </h3>
            <span className="text-xs text-[#A3A098] shrink-0">Demo Form</span>
          </div>

          {/* Property Selector */}
          <div>
            <label
              htmlFor="inquiry-property"
              className="block text-xs font-medium text-[#A3A098]"
            >
              Property of Interest
            </label>
            <select
              id="inquiry-property"
              value={values.propertySlug}
              onChange={(e) => setValues((prev) => ({ ...prev, propertySlug: e.target.value }))}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] transition-colors focus:border-[#D4AF6A] focus:outline-none"
            >
              <option value="">General Inquiry / Need Property Recommendations</option>
              {SAMPLE_PROPERTIES.map((prop) => (
                <option key={prop.slug} value={prop.slug}>
                  {prop.name} — {prop.locationLabel}
                </option>
              ))}
            </select>
          </div>

          <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
            {/* Full Name */}
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#A3A098]">
                Full Name <span className="text-[#D4AF6A]">*</span>
              </label>
              <input
                id="inquiry-name"
                type="text"
                autoComplete="name"
                placeholder="e.g., Maria Santos"
                value={values.fullName}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="inquiry-phone" className="block text-xs font-medium text-[#A3A098]">
                Contact Number <span className="text-[#D4AF6A]">*</span>
              </label>
              <input
                id="inquiry-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+63 917 000 0000"
                value={values.phone}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] tabular-nums placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
            {/* Email */}
            <div>
              <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#A3A098]">
                Email Address <span className="text-[#D4AF6A]">*</span>
              </label>
              <input
                id="inquiry-email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={values.email}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Preferred Contact Method */}
            <div>
              <label htmlFor="inquiry-method" className="block text-xs font-medium text-[#A3A098]">
                Preferred Contact Method
              </label>
              <select
                id="inquiry-method"
                value={values.preferredMethod}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    preferredMethod: e.target.value as FormValues['preferredMethod'],
                  }))
                }
                className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Facebook Messenger">Facebook Messenger</option>
                <option value="Email">Email</option>
              </select>
            </div>
          </div>

          {mode === 'viewing' && (
            <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
              <div>
                <label htmlFor="viewing-date" className="block text-xs font-medium text-[#A3A098]">
                  Preferred Viewing Date <span className="text-[#D4AF6A]">*</span>
                </label>
                <input
                  id="viewing-date"
                  type="date"
                  min={minDate}
                  value={values.preferredDate}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, preferredDate: e.target.value }));
                    if (errors.preferredDate)
                      setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                  }}
                  aria-invalid={Boolean(errors.preferredDate)}
                  className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] tabular-nums focus:border-[#D4AF6A] focus:outline-none"
                />
                {errors.preferredDate && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {errors.preferredDate}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="viewing-time" className="block text-xs font-medium text-[#A3A098]">
                  Preferred Time Window
                </label>
                <select
                  id="viewing-time"
                  value={values.preferredTime}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, preferredTime: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] focus:border-[#D4AF6A] focus:outline-none"
                >
                  <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
                  <option value="Afternoon (1:00 PM – 4:00 PM)">Afternoon (1:00 PM – 4:00 PM)</option>
                  <option value="Late Afternoon (4:00 PM – 6:00 PM)">
                    Late Afternoon (4:00 PM – 6:00 PM)
                  </option>
                </select>
              </div>
            </div>
          )}

          {/* Message */}
          <div>
            <label htmlFor="inquiry-message" className="block text-xs font-medium text-[#A3A098]">
              {mode === 'viewing' ? 'Viewing Notes (Optional)' : 'Message / Questions'}{' '}
              {mode === 'inquiry' && <span className="text-[#D4AF6A]">*</span>}
            </label>
            <textarea
              id="inquiry-message"
              rows={compact ? 3 : 4}
              placeholder={
                mode === 'viewing'
                  ? 'Share number of attendees, financing questions, or preferred meeting point.'
                  : 'Ask about sample pricing terms, floor plans, nearby schools, or availability.'
              }
              value={values.message}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(errors.message)}
              className="mt-1.5 w-full rounded-sm border hairline-border bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F2ED] placeholder:text-[#A3A098]/45 focus:border-[#D4AF6A] focus:outline-none"
            />
            {errors.message && (
              <p role="alert" className="mt-1 text-xs text-rose-400">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors hover:bg-[#E2C282]"
          >
            <Send className="h-4 w-4" />
            <span>
              {mode === 'viewing' ? 'Request Viewing Schedule' : 'Send Property Inquiry'}
            </span>
          </button>

          {/* Direct Channels */}
          <div className="border-t hairline-border pt-4">
            <p className="text-xs text-[#A3A098]">Prefer direct messaging? (Demo Placeholders)</p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', {
                    property_slug: values.propertySlug || 'general',
                  })
                }
                className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border hairline-border px-2 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.contact.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('messenger_click', {
                    property_slug: values.propertySlug || 'general',
                  })
                }
                className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border hairline-border px-2 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>Messenger</span>
              </a>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() =>
                  trackEvent('phone_click', {
                    property_slug: values.propertySlug || 'general',
                  })
                }
                className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border hairline-border px-2 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF6A]" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

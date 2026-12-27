import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import {CONTACT_PLACEHOLDERS} from '../data/farmstayData';

interface BookingSectionProps {
  preferredSpace: string;
  onClearPreferredSpace: () => void;
}

interface BookingFormState {
  guestName: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  specialRequests: string;
}

const INITIAL_FORM: BookingFormState = {
  guestName: '',
  phone: '',
  email: '',
  checkIn: '',
  checkOut: '',
  guests: '4',
  specialRequests: '',
};

export function BookingSection({preferredSpace, onClearPreferredSpace}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preferredSpace) {
      setForm((prev) => ({
        ...prev,
        specialRequests: prev.specialRequests
          ? prev.specialRequests
          : `Interested in: ${preferredSpace}`,
      }));
      setSubmitted(false);
    }
  }, [preferredSpace]);

  const buildWhatsAppUrl = () => {
    const lines = [
      'Hello DeccanFarmstay, I would like to enquire about a stay.',
      form.guestName ? `Name: ${form.guestName}` : '',
      form.phone ? `Phone: ${form.phone}` : '',
      form.email ? `Email: ${form.email}` : '',
      form.checkIn ? `Check-in: ${form.checkIn}` : '',
      form.checkOut ? `Check-out: ${form.checkOut}` : '',
      form.guests ? `Guests: ${form.guests}` : '',
      form.specialRequests ? `Notes: ${form.specialRequests}` : '',
    ].filter(Boolean);

    return `https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!form.guestName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.checkIn || !form.checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (form.checkOut <= form.checkIn) {
      setError('Check-out date must be after your check-in date.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError('');
    onClearPreferredSpace();
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Copy & Direct WhatsApp Option */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#8C6D3F] uppercase mb-3">
              Direct Enquiries
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1A1A] leading-[1.1]">
              Your Countryside Escape Awaits
            </h2>
            <p className="mt-5 text-base text-[#5A5A5A] leading-relaxed">
              Share your preferred dates and group size below. Our team will confirm availability,
              room details, and booking terms directly with you.
            </p>

            <div className="mt-8 pt-7 border-t border-[#E5E1D9]">
              <p className="text-sm font-medium text-[#1A1A1A] mb-3">
                Prefer to message us directly?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>
              <p className="mt-3 text-xs text-[#5A5A5A] tabular-nums">
                Call or WhatsApp: {CONTACT_PLACEHOLDERS.phoneDisplay}
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-[#F8F7F4] rounded-xl p-6 sm:p-10 border border-[#E5E1D9]">
            {submitted ? (
              <div className="py-6 text-center sm:text-left">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1A1A1A]/8 text-[#1A1A1A] mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-3xl font-medium text-[#1A1A1A]">
                  Enquiry Ready to Send
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#5A5A5A] leading-relaxed max-w-xl">
                  Thank you, <span className="font-medium text-[#1A1A1A]">{form.guestName}</span>.
                  Your stay details for <span className="font-medium tabular-nums">{form.checkIn}</span>{' '}
                  to <span className="font-medium tabular-nums">{form.checkOut}</span> (
                  <span className="tabular-nums">{form.guests}</span> guests) have been prepared.
                  Send them instantly on WhatsApp to confirm availability.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md border border-[#D4CFC5] bg-white text-[#1A1A1A] hover:bg-[#F1EEE9] transition-colors cursor-pointer min-h-[44px]"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {preferredSpace && (
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E5E1D9] text-xs font-medium text-[#8C6D3F]">
                    <span>Enquiring about: {preferredSpace}</span>
                    <button
                      type="button"
                      onClick={onClearPreferredSpace}
                      className="underline hover:text-[#1A1A1A] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="guestName"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      required
                      value={form.guestName}
                      onChange={(e) => setForm({...form, guestName: e.target.value})}
                      placeholder="Your full name"
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      placeholder="+91 93461 23497"
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      placeholder="you@example.com"
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Number of Guests *
                    </label>
                    <input
                      id="guests"
                      type="number"
                      min={1}
                      max={40}
                      required
                      value={form.guests}
                      onChange={(e) => setForm({...form, guests: e.target.value})}
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] tabular-nums focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="checkIn"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Check-in Date *
                    </label>
                    <input
                      id="checkIn"
                      type="date"
                      required
                      value={form.checkIn}
                      onChange={(e) => setForm({...form, checkIn: e.target.value})}
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] tabular-nums focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkOut"
                      className="block text-xs font-medium text-[#1A1A1A] mb-2"
                    >
                      Check-out Date *
                    </label>
                    <input
                      id="checkOut"
                      type="date"
                      required
                      value={form.checkOut}
                      onChange={(e) => setForm({...form, checkOut: e.target.value})}
                      className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] tabular-nums focus:outline-none focus:border-[#1A1A1A] min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="specialRequests"
                    className="block text-xs font-medium text-[#1A1A1A] mb-2"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequests"
                    rows={3}
                    value={form.specialRequests}
                    onChange={(e) => setForm({...form, specialRequests: e.target.value})}
                    placeholder="Share timing preferences, celebration notes, or any questions about the stay."
                    className="w-full rounded-md bg-white border border-[#D4CFC5] px-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium rounded-md bg-[#1A1A1A] text-white hover:bg-[#333333] transition-colors cursor-pointer min-h-[46px]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Booking Enquiry</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium rounded-md border border-[#1A1A1A] text-[#1A1A1A] bg-white hover:bg-[#F1EEE9] transition-colors min-h-[46px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

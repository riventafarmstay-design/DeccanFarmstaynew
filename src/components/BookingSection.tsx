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

  const inputClass =
    'w-full rounded-[2px] bg-[#FDFCF9] border border-[#E2DDD2] px-4 py-3 text-sm text-[#161412] placeholder:text-[#8E867B] focus:outline-none focus:border-[#9A7B4F] min-h-[44px]';

  return (
    <section
      id="booking"
      className="py-24 sm:py-32 bg-[#FDFCF9] text-[#161412] border-t border-[#E2DDD2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A7B4F] mb-3 uppercase">
              Private Reservations
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#161412] leading-[1.08]">
              Reserve Your Countryside Retreat
            </h2>
            <p className="mt-5 text-base text-[#5F584E] leading-relaxed">
              Share your preferred dates and group size below. Our team will confirm availability,
              suite details, and booking terms directly with you.
            </p>

            <div className="mt-9 pt-7 border-t border-[#E2DDD2]">
              <p className="text-sm font-medium text-[#161412] mb-3">
                Prefer direct concierge assistance?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[13px] font-medium tracking-[0.05em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2B26] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Reserve via WhatsApp</span>
              </a>
              <p className="mt-3 text-xs text-[#5F584E] tabular-nums">
                Call or WhatsApp: {CONTACT_PLACEHOLDERS.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E2DDD2] p-6 sm:p-10">
            {submitted ? (
              <div className="py-6 text-center sm:text-left">
                <div className="inline-flex items-center justify-center w-12 h-12 border border-[#9A7B4F]/40 bg-[#F5F2EC] text-[#9A7B4F] mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-3xl font-medium text-[#161412]">
                  Enquiry Ready to Send
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#5F584E] leading-relaxed max-w-xl">
                  Thank you, <span className="font-medium text-[#161412]">{form.guestName}</span>.
                  Your stay details for <span className="font-medium tabular-nums">{form.checkIn}</span>{' '}
                  to <span className="font-medium tabular-nums">{form.checkOut}</span> (
                  <span className="tabular-nums">{form.guests}</span> guests) are prepared. Send
                  them on WhatsApp to confirm availability.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[13px] font-medium tracking-[0.04em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2B26] transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3 text-[13px] font-medium rounded-[2px] border border-[#E2DDD2] bg-[#FDFCF9] text-[#161412] hover:bg-[#F5F2EC] transition-colors cursor-pointer min-h-[44px]"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {preferredSpace && (
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E2DDD2] text-xs font-medium text-[#9A7B4F]">
                    <span>Enquiring about: {preferredSpace}</span>
                    <button
                      type="button"
                      onClick={onClearPreferredSpace}
                      className="underline hover:text-[#161412] cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="guestName"
                      className="block text-xs font-medium text-[#161412] mb-2"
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
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-[#161412] mb-2"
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
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-[#161412] mb-2"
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
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-xs font-medium text-[#161412] mb-2"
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
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="checkIn"
                      className="block text-xs font-medium text-[#161412] mb-2"
                    >
                      Check-in Date *
                    </label>
                    <input
                      id="checkIn"
                      type="date"
                      required
                      value={form.checkIn}
                      onChange={(e) => setForm({...form, checkIn: e.target.value})}
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkOut"
                      className="block text-xs font-medium text-[#161412] mb-2"
                    >
                      Check-out Date *
                    </label>
                    <input
                      id="checkOut"
                      type="date"
                      required
                      value={form.checkOut}
                      onChange={(e) => setForm({...form, checkOut: e.target.value})}
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="specialRequests"
                    className="block text-xs font-medium text-[#161412] mb-2"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequests"
                    rows={3}
                    value={form.specialRequests}
                    onChange={(e) => setForm({...form, specialRequests: e.target.value})}
                    placeholder="Share timing preferences, celebration notes, or any questions about the stay."
                    className="w-full rounded-[2px] bg-[#FDFCF9] border border-[#E2DDD2] px-4 py-3 text-sm text-[#161412] placeholder:text-[#8E867B] focus:outline-none focus:border-[#9A7B4F]"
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
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] font-medium tracking-[0.05em] rounded-[2px] bg-[#161412] text-[#FDFCF9] hover:bg-[#2F2B26] transition-colors cursor-pointer min-h-[46px]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Reservation Enquiry</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] rounded-[2px] border border-[#161412] text-[#161412] bg-white hover:bg-[#F5F2EC] transition-colors min-h-[46px]"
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

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  CAMPUS_INFO,
  NAV_LINKS,
  PROGRAMS,
  VISIT_DAY_OPTIONS,
} from './preschoolData';
import { BrandMark } from './BrandMark';
import { Reveal, ShimmerOverlay, SOFT_SPRING } from './MotionPrimitives';

const PROGRAM_OPTIONS = PROGRAMS.map((p) => `${p.name} (${p.ageGroup})`);

function buildInquiryWhatsAppUrl(record) {
  const message = [
    'Hello BaaMaa’s Boutique Preschool,',
    'I would like to book a Campus Visit (Admissions 2027–28).',
    '',
    `Parent Name: ${record.parentName.trim()}`,
    `Child's Name & Age: ${record.childNameAndAge.trim()}`,
    `Mobile Number: ${record.mobileNumber.trim()}`,
    `Selected Program: ${record.program}`,
    `Preferred Visit Day: ${record.preferredVisitDay}`,
  ].join('\n');

  return `${CAMPUS_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function InquiryFooterSection({ selectedProgram, onProgramChange }) {
  const [formData, setFormData] = useState({
    parentName: '',
    childNameAndAge: '',
    mobileNumber: '',
    program: selectedProgram || PROGRAM_OPTIONS[0],
    preferredVisitDay: VISIT_DAY_OPTIONS[0],
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (selectedProgram) {
      setFormData((prev) => ({ ...prev, program: selectedProgram }));
      setSubmittedRecord(null);
    }
  }, [selectedProgram]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.parentName.trim() || formData.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter parent’s full name.';
    }
    if (!formData.childNameAndAge.trim()) {
      nextErrors.childNameAndAge = 'Please enter child’s name and age (e.g., Aarav, 3 yrs).';
    }
    const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'program' && onProgramChange) {
      onProgramChange(value);
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const record = { ...formData };
    const whatsappUrl = buildInquiryWhatsAppUrl(record);
    setSubmittedRecord({ ...record, whatsappUrl });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData({
      parentName: '',
      childNameAndAge: '',
      mobileNumber: '',
      program: selectedProgram || PROGRAM_OPTIONS[0],
      preferredVisitDay: VISIT_DAY_OPTIONS[0],
    });
  };

  return (
    <>
      <section id="inquiry" className="bg-[#FFFDF9]/95 py-16 sm:py-24 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left Column: Campus Details */}
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#92400E]">
                <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>Admissions 2027–28</span>
              </span>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B]">
                Book Your Personal Campus Visit
              </h2>
              <p className="mt-4 text-base text-[#334155] leading-relaxed">
                Come see our classrooms, meet our warm educators, and let your child explore our
                curated toys in person. Seats are strictly capped at 50 children.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-200/80">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0284C7]/12 text-[#0284C7]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1E293B]">
                      Campus Address
                    </h3>
                    <p className="mt-1 text-sm text-[#334155] leading-relaxed">
                      {CAMPUS_INFO.addressLine1}
                      <br />
                      {CAMPUS_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-200/80">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#D97706]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1E293B]">
                      Visiting Hours
                    </h3>
                    <p className="mt-1 text-sm text-[#334155]">{CAMPUS_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-xs ring-1 ring-slate-200/80">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#059669]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1E293B]">
                      Admissions Desk
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
                      <a
                        href={CAMPUS_INFO.phones[0].href}
                        className="text-[#0284C7] hover:underline"
                      >
                        {CAMPUS_INFO.phones[0].display}
                      </a>
                      <span className="text-slate-300" aria-hidden="true">
                        /
                      </span>
                      <a
                        href={CAMPUS_INFO.phones[1].href}
                        className="text-[#0284C7] hover:underline"
                      >
                        {CAMPUS_INFO.phones[1].display}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prominent Green WhatsApp Quick-Action */}
              <div className="mt-7">
                <motion.a
                  href={CAMPUS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SOFT_SPRING}
                  className="group relative overflow-hidden inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#16A34A] px-7 py-4 text-base font-bold text-white shadow-lg shadow-[#16A34A]/25 hover:bg-[#15803D] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                >
                  <ShimmerOverlay />
                  <MessageCircle className="relative z-10 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">Chat on WhatsApp</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.a>
              </div>
            </Reveal>

            {/* Right Column: Validated Inquiry Form */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-6 sm:p-9 shadow-[0_20px_50px_rgb(30,41,59,0.08)] ring-1 ring-slate-200/80">
                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-6 text-center sm:text-left"
                  >
                    <div className="mx-auto sm:mx-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#059669]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-extrabold text-[#1E293B]">
                      Warmly Received, {submittedRecord.parentName}!
                    </h3>
                    <p className="mt-3 text-base text-[#334155] leading-relaxed">
                      Thank you for booking a campus visit for{' '}
                      <strong className="text-[#1E293B]">{submittedRecord.childNameAndAge}</strong>{' '}
                      in <strong className="text-[#0284C7]">{submittedRecord.program}</strong>. Our
                      admissions coordinator at Sanskruti S-Square will call you on{' '}
                      <strong className="text-[#1E293B]">{submittedRecord.mobileNumber}</strong>{' '}
                      shortly to confirm your{' '}
                      <strong className="text-[#1E293B]">
                        {submittedRecord.preferredVisitDay}
                      </strong>{' '}
                      slot.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                      <a
                        href={submittedRecord.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open Inquiry in WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-[#FFFDF9] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-slate-100 transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#1E293B]">
                          Schedule Your Tour &amp; Reserve a Seat Inquiry
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                          Takes 30 seconds • Zero obligation
                        </p>
                      </div>
                      <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]">
                        Limited 50 Seats
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Parent's Name */}
                      <div>
                        <label
                          htmlFor="parent-name"
                          className="block text-sm font-bold text-[#1E293B] mb-1.5"
                        >
                          Parent’s Name <span className="text-[#F59E0B]">*</span>
                        </label>
                        <input
                          id="parent-name"
                          type="text"
                          value={formData.parentName}
                          onChange={(e) => handleChange('parentName', e.target.value)}
                          placeholder="e.g., Hetal Patel"
                          aria-invalid={Boolean(errors.parentName)}
                          className={`w-full rounded-2xl border bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.parentName
                              ? 'border-rose-400 focus:ring-rose-400'
                              : 'border-slate-200 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
                          }`}
                        />
                        {errors.parentName && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.parentName}
                          </p>
                        )}
                      </div>

                      {/* Child's Name & Age */}
                      <div>
                        <label
                          htmlFor="child-name-age"
                          className="block text-sm font-bold text-[#1E293B] mb-1.5"
                        >
                          Child’s Name &amp; Age <span className="text-[#F59E0B]">*</span>
                        </label>
                        <input
                          id="child-name-age"
                          type="text"
                          value={formData.childNameAndAge}
                          onChange={(e) => handleChange('childNameAndAge', e.target.value)}
                          placeholder="e.g., Aarav, 3 Years"
                          aria-invalid={Boolean(errors.childNameAndAge)}
                          className={`w-full rounded-2xl border bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.childNameAndAge
                              ? 'border-rose-400 focus:ring-rose-400'
                              : 'border-slate-200 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
                          }`}
                        />
                        {errors.childNameAndAge && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.childNameAndAge}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Mobile Number */}
                      <div>
                        <label
                          htmlFor="mobile-number"
                          className="block text-sm font-bold text-[#1E293B] mb-1.5"
                        >
                          Mobile Number <span className="text-[#F59E0B]">*</span>
                        </label>
                        <input
                          id="mobile-number"
                          type="tel"
                          inputMode="tel"
                          value={formData.mobileNumber}
                          onChange={(e) => handleChange('mobileNumber', e.target.value)}
                          placeholder="+91 98765 43210"
                          aria-invalid={Boolean(errors.mobileNumber)}
                          className={`w-full rounded-2xl border bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                            errors.mobileNumber
                              ? 'border-rose-400 focus:ring-rose-400'
                              : 'border-slate-200 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
                          }`}
                        />
                        {errors.mobileNumber && (
                          <p className="mt-1.5 text-xs font-medium text-rose-600">
                            {errors.mobileNumber}
                          </p>
                        )}
                      </div>

                      {/* Program Interested In */}
                      <div>
                        <label
                          htmlFor="program-select"
                          className="block text-sm font-bold text-[#1E293B] mb-1.5"
                        >
                          Program Interested In
                        </label>
                        <select
                          id="program-select"
                          value={formData.program}
                          onChange={(e) => handleChange('program', e.target.value)}
                          className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E293B] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 transition-colors"
                        >
                          {PROGRAM_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Visit Day */}
                    <div>
                      <label
                        htmlFor="visit-day"
                        className="block text-sm font-bold text-[#1E293B] mb-1.5"
                      >
                        Preferred Visit Day
                      </label>
                      <select
                        id="visit-day"
                        value={formData.preferredVisitDay}
                        onChange={(e) => handleChange('preferredVisitDay', e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-[#FFFDF9] px-4 py-3 text-sm text-[#1E293B] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25 transition-colors"
                      >
                        {VISIT_DAY_OPTIONS.map((day) => (
                          <option key={day} value={day}>
                            {day}
                          </option>
                        ))}
                      </select>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SOFT_SPRING}
                      className="group relative overflow-hidden inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-7 py-4 text-base font-bold text-[#1E293B] shadow-lg shadow-[#F59E0B]/25 hover:bg-[#D97706] hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                    >
                      <ShimmerOverlay />
                      <Send className="relative z-10 h-4 w-4" aria-hidden="true" />
                      <span className="relative z-10">Confirm Campus Visit Request</span>
                      <ArrowRight
                        className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <BrandMark className="h-12 w-12 sm:h-14 sm:w-14 shrink-0" darkSurface />
                <div>
                  <span className="block font-display text-lg font-extrabold text-white">
                    BaaMaa’s Boutique Preschool
                  </span>
                  <span className="block text-xs text-slate-400">
                    Child Development &amp; Early Learning Center
                  </span>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300/90 max-w-sm">
                Nurturing curious, confident, screen-free little learners in Visnagar with
                Montessori play-way discovery and a warm 50-child boutique community.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Quick Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-[#F59E0B] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#inquiry"
                    className="text-slate-300 hover:text-[#F59E0B] transition-colors"
                  >
                    Book a Campus Visit
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Visit &amp; Connect
              </h3>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                {CAMPUS_INFO.addressLine1} {CAMPUS_INFO.addressLine2}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={CAMPUS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-[#16A34A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-[#0284C7] transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={`mailto:${CAMPUS_INFO.email}`}
                  aria-label="Email admissions"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-[#F59E0B] hover:text-[#1E293B] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-7 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026–2027 BaaMaa’s Boutique Preschool &amp; Child Development Center, Visnagar</p>
            <p>Screen-Free Early Learning • Max 50 Children</p>
          </div>
        </div>
      </footer>
    </>
  );
}

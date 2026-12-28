import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, Phone, MapPin, Calendar, Clock, Send, CheckCircle2, 
  HelpCircle, MessageSquare, Building2, User, FileText, 
  ArrowRight, AlertCircle, ChevronDown, ChevronUp, Loader2
} from 'lucide-react';
import { 
  ITPI_OFFICE_MAP_URL, 
  LUCKNOW_MAP_URL, 
  ITPI_PHONE_LINK,
  ITPI_PHONE_NUMBER,
  ITPI_WHATSAPP_LINK
} from '../constants/contactLinks';
import { submitContactInquiry } from '../api/contact.Api';
import FormLoader from '../components/common/FormLoader';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    queryTopic: 'General Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  // Email Regex Validator
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  };

  // Indian/International Phone Validator
  const isValidPhone = (phone) => {
    if (!phone || phone.trim() === '') return true; // Optional field
    const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
    const withoutCountryCode = cleaned.startsWith('91') && cleaned.length === 12 ? cleaned.slice(2) : cleaned;
    return /^[6-9]\d{9}$/.test(withoutCountryCode);
  };

  // Field Level Validation
  const validateField = (name, value) => {
    let err = '';
    const val = (value || '').trim();

    if (name === 'fullName') {
      if (!val) {
        err = 'Please enter your full name.';
      } else if (val.length < 3) {
        err = 'Full name must be at least 3 characters.';
      } else if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(val)) {
        err = 'Name should only contain letters and standard characters.';
      }
    } else if (name === 'email') {
      if (!val) {
        err = 'Please enter your email address.';
      } else if (!isValidEmail(val)) {
        err = 'Please enter a valid email address (e.g. planner@example.com).';
      }
    } else if (name === 'phone') {
      if (val && !isValidPhone(val)) {
        err = 'Please enter a valid 10-digit mobile number (e.g. 9415012345).';
      }
    } else if (name === 'message' && val) {
      
    }

    return err;
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  // Handle Input Blur
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Validate all fields
    const newErrors = {};
    const newTouched = {
      fullName: true,
      email: true,
      phone: true,
      queryTopic: true,
      message: true,
    };

    ['fullName', 'email', 'phone', 'message'].forEach((field) => {
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });
    

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementById(`field-${firstErrorKey}`);
      if (element) {
        element.focus();
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactInquiry({
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        number: formData.phone.trim(),
        queryTopic: formData.queryTopic,
        message: formData.message.trim(),
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
        'Unable to submit your inquiry. Please check the server connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How does our Regional Chapter officially submit participant entries?',
      a: 'All state contingent rosters must be authorized by the respective State Chapter Chairperson and Regional Sports Coordinator, then submitted through the online Register Team portal or via official email to itpisports27@gmail.com.',
    },
    {
      q: 'Can non-playing members or families accompany the team?',
      a: 'Yes, all playing and non-playing ITPI members accompanying the team must register with a charge of ₹2,000/- per person. Hotel accommodation on twin-sharing basis is ₹2,500/day. A member attending with their spouse pays an additional ₹4,000 registration fee plus ₹2,500/day for 4 days.',
    },
    {
      q: 'Where will the sports tournaments take place?',
      a: 'Matches will take place across Lucknow’s premier facilities including KD Singh Babu Stadium, Lucknow Golf Club, and central indoor wooden sports complexes. Detailed venue schedules are circulated to registered team managers.',
    },
    {
      q: 'Will local pickup be arranged from Lucknow Airport or Railway Station?',
      a: 'Yes, designated helpdesks and transport coordination will be operational at CCS International Airport (Amausi) and Charbagh Railway Station for all state contingents who share their travel itinerary in advance.',
    },
  ];

  return (
    <div className="py-6 sm:py-9 bg-slate-50 text-slate-900">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================
            1. PAGE HEADER
        ======================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 border border-blue-200 text-[#0F3D8C] text-xs font-bold uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>Official Organizing Secretariat Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Contact &amp; Assistance Desk
          </h1>

          <div className="h-1.5 w-24 bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] rounded-full mx-auto" />

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Have questions regarding State Chapter nominations, sports rules, delegation travel, or accommodation in Lucknow? Connect directly with the ITPI Uttar Pradesh Regional Chapter committee.
          </p>
        </div>

        {/* ========================================================
            2. MAIN 2-COLUMN SECTION: FORM (LEFT) & INFO CARDS (RIGHT)
        ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start mb-16">
          
          {/* LEFT COLUMN: INTERACTIVE CONTACT FORM (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-md p-6 sm:p-10">
            
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    Inquiry Received Successfully
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    Thank You, {formData.fullName}!
                  </h3>
                  
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 max-w-sm mx-auto text-left text-xs space-y-1">
                  <div><strong>Topic:</strong> {formData.queryTopic}</div>
                  <div><strong>Email:</strong> {formData.email}</div>
                  {formData.phone && <div><strong>Phone:</strong> {formData.phone}</div>}
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError('');
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      queryTopic: 'General Inquiry',
                      message: '',
                    });
                    setErrors({});
                    setTouched({});
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#0F3D8C] hover:bg-blue-900 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="relative space-y-5 rounded-xl">
                <FormLoader show={isSubmitting} text="Submitting Inquiry..." />
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                    Direct Secretariat Inquiry Form
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                    Send Us Your Query
                  </h2>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="field-fullName" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>Full Name</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="field-fullName"
                      name="fullName"
                      type="text"
                      placeholder="e.g. Ar. Sanjay Gupta"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!(touched.fullName && errors.fullName)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium text-slate-900 focus:bg-white focus:outline-none transition ${
                        touched.fullName && errors.fullName
                          ? 'border-red-500 bg-red-50/50 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                          : 'border-slate-200 bg-slate-50 focus:border-[#0F3D8C]'
                      }`}
                    />
                    {touched.fullName && errors.fullName && (
                      <p role="alert" className="text-[11px] font-semibold text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="field-email" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>Email Address</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="text"
                      placeholder="planner@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!(touched.email && errors.email)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium text-slate-900 focus:bg-white focus:outline-none transition ${
                        touched.email && errors.email
                          ? 'border-red-500 bg-red-50/50 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                          : 'border-slate-200 bg-slate-50 focus:border-[#0F3D8C]'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p role="alert" className="text-[11px] font-semibold text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Phone & Inquiry Topic */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="field-phone" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      <span>WhatsApp / Mobile No. (Optional)</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. 94150 12345"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!(touched.phone && errors.phone)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium text-slate-900 focus:bg-white focus:outline-none transition ${
                        touched.phone && errors.phone
                          ? 'border-red-500 bg-red-50/50 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                          : 'border-slate-200 bg-slate-50 focus:border-[#0F3D8C]'
                      }`}
                    />
                    {touched.phone && errors.phone && (
                      <p role="alert" className="text-[11px] font-semibold text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="field-queryTopic" className="text-xs font-bold text-slate-700">
                      <span>Subject / Inquiry Category</span>
                    </label>
                    <select
                      id="field-queryTopic"
                      name="queryTopic"
                      value={formData.queryTopic}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-[#0F3D8C] transition cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Registration Help">Registration Help</option>
                      <option value="Sports Rules & Discipline Regulations">Sports Rules &amp; Discipline Regulations</option>
                      <option value="Accommodation & Hotel Bookings">Accommodation &amp; Hotel Bookings</option>
                      <option value="Airport / Station Transit Assistance">Airport / Station Transit Assistance</option>
                      <option value="Sponsorship & Exhibition Stalls">Sponsorship &amp; Exhibition Stalls</option>
                    </select>
                    
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label htmlFor="field-message" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <span>Your Message (Optional)</span>
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    placeholder="Please describe your question or how we can help..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!(touched.message && errors.message)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium text-slate-900 focus:bg-white focus:outline-none transition resize-y ${
                      touched.message && errors.message
                        ? 'border-red-500 bg-red-50/50 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                        : 'border-slate-200 bg-slate-50 focus:border-[#0F3D8C]'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p role="alert" className="text-[11px] font-semibold text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit CTA */}
                {submitError && (
                  <div role="alert" className="p-3 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-semibold flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#DC2626] to-[#B70D2B] hover:from-red-600 hover:to-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-red-950/20 hover:-translate-y-0.5 transition cursor-pointer"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry to Secretariat'}</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  Official responses are typically sent within 24 working hours. Urgent matters can call the helpline number.
                </p>

              </form>
            )}

          </div>

          {/* RIGHT COLUMN: SECRETARIAT CARDS & CONTACT CHANNELS (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. Office Location Card */}
            <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-[#DC2626] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Host Secretariat Office
                  </span>
                  <h3 className="text-base font-bold text-slate-900">
                    ITPI UP Regional Chapter
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Institute of Town Planners, India – Uttar Pradesh Regional Chapter, Lucknow – 226001, Uttar Pradesh, India.
              </p>

              <a
                href={ITPI_OFFICE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D8C] hover:text-blue-900 hover:underline"
              >
                <span>View on Google Maps</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#DC2626]" />
              </a>
            </div>

            {/* 2. Direct Channels (Email & Phone) */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-[#081A3A] to-[#0F3D8C] text-white shadow-md space-y-5">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                  Official Channels
                </span>
                <h3 className="text-lg font-bold text-white">
                  Direct Inquiries &amp; Helplines
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <span className="text-white/60 block text-[10px] uppercase font-bold">Email Desk</span>
                    <a href="mailto:itpisports27@gmail.com" className="text-white font-bold hover:text-amber-300 transition">
                      itpisports27@gmail.com
                    </a>
                  </div>
                </div>

                {/* Call & WhatsApp Helpline */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-emerald-300" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-white/60 block text-[10px] uppercase font-bold">Call &amp; WhatsApp Helpline</span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a href={ITPI_PHONE_LINK} className="text-white font-bold hover:text-amber-300 transition">
                        {ITPI_PHONE_NUMBER}
                      </a>
                      <a
                        href={ITPI_WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#25D366] text-white text-[10px] font-extrabold uppercase tracking-wider hover:brightness-110 transition"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
                {/* Timing */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <span className="text-white/60 block text-[10px] uppercase font-bold">Office Working Hours</span>
                    <span className="text-white/90 font-medium">
                      Monday to Saturday: 9:30 AM – 6:30 PM IST
                    </span>
                  </div>
                </div>
              </div>

              {/* Nomination Quick Action */}
              <div className="pt-2 border-t border-white/10">
                <Link
                  to="/register"
                  className="w-full py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition"
                >
                  <span>Go to Registration Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 3. Event Dates & Host Banner */}
            <div className="p-5 rounded-lg bg-amber-50 border border-amber-200/80 text-xs text-amber-950 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
              <div>
                <strong>Second ITPI National Sports Meet 2027</strong>
                <p className="text-[11px] text-amber-800">8th – 10th January 2027 • Lucknow, Uttar Pradesh</p>
              </div>
            </div>

          </div>

        </div>

        {/* ========================================================
            3. FREQUENTLY ASKED QUESTIONS (FAQ ACCORDION)
        ======================================================== */}
        
<div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-white via-slate-50 to-blue-50/60 border border-slate-200/80 shadow-xl shadow-slate-200/40 p-6 sm:p-10 lg:p-12 mb-10">

  {/* Decorative Background */}
  <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />

  {/* Header */}
  <div className="relative text-center max-w-2xl mx-auto mb-10 space-y-3">
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-[#DC2626] text-[11px] font-extrabold uppercase tracking-[0.18em]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
      Quick Answers
    </span>

    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900">
      Frequently Asked <span className="text-[#0F3D8C]">Questions</span>
    </h2>

    <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
      Find answers to common questions from State Chapter leaders,
      participants, and delegates.
    </p>

    <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#DC2626] to-[#0F3D8C] mx-auto pt-0" />
  </div>

  {/* FAQ List */}
  <div className="relative max-w-3xl mx-auto space-y-3">
    {faqs.map((faq, fIdx) => {
      const isOpen = activeFaq === fIdx;

      return (
        <div
          key={fIdx}
          className={`group rounded-lg border transition-all duration-300 overflow-hidden ${
            isOpen
              ? "bg-white border-blue-200 shadow-lg shadow-blue-900/5"
              : "bg-white/80 border-slate-200 hover:border-blue-200 hover:shadow-md"
          }`}
        >
          <button
            onClick={() => setActiveFaq(isOpen ? null : fIdx)}
            aria-expanded={isOpen}
            className="w-full flex items-center gap-4 text-left p-4 sm:p-5 cursor-pointer"
          >
            {/* Number */}
            <span
              className={`shrink-0 flex items-center justify-center w-9 h-9 rounded-xl text-xs font-black transition-all duration-300 ${
                isOpen
                  ? "bg-[#0F3D8C] text-white"
                  : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#0F3D8C]"
              }`}
            >
              {String(fIdx + 1).padStart(2, "0")}
            </span>

            {/* Question */}
            <span
              className={`flex-1 text-sm sm:text-base font-bold leading-relaxed transition-colors ${
                isOpen ? "text-[#0F3D8C]" : "text-slate-800"
              }`}
            >
              {faq.q}
            </span>

            {/* Toggle Icon */}
            <span
              className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                isOpen
                  ? "bg-red-50 text-[#DC2626] rotate-180"
                  : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-[#0F3D8C]"
              }`}
            >
              {isOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {/* Answer */}
          <div
            className={`grid transition-all duration-300 ease-in-out ${
              isOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="ml-[3.75rem] mr-4 sm:mr-5 pb-5 pr-2">
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-sm text-slate-600 leading-7">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>

  {/* Footer */}
  <div className="relative mt-8 text-center">
    <p className="text-xs text-slate-400">
      Still have questions? Please contact our support team.
    </p>
  </div>

</div>


      </div>
    </div>
  );
}

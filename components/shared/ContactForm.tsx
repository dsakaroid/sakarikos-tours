'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendInquiry, InquiryFormData } from '@/actions/sendInquiry';

interface FormContent {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  serviceType: string;
  serviceOptions: string[];
  pickup: string;
  pickupPlaceholder: string;
  destination: string;
  destinationPlaceholder: string;
  date: string;
  passengers: string;
  passengersPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successMessage: string;
  errorMessage: string;
}

interface DefaultValues {
  pickup?: string;
  destination?: string;
  date?: string;
  passengers?: string;
}

export default function ContactForm({ content, defaultValues }: { content: FormContent; defaultValues?: DefaultValues }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InquiryFormData>({ defaultValues });

  const onSubmit = async (data: InquiryFormData) => {
    setStatus('submitting');
    const result = await sendInquiry(data);
    if (result.success) {
      setStatus('success');
      reset();
    } else {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass-card rounded-xl p-12 text-center border border-[#FFFFFF]/20">
        <div className="w-16 h-16 bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[#FFFFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold text-white mb-3">{content.successTitle}</h3>
        <p className="text-[#888888]">{content.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">{content.name} *</label>
          <input
            {...register('name', { required: true })}
            placeholder={content.namePlaceholder}
            className={`form-input ${errors.name ? 'border-red-500/50' : ''}`}
          />
        </div>
        <div>
          <label className="form-label">{content.email} *</label>
          <input
            {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
            type="email"
            placeholder={content.emailPlaceholder}
            className={`form-input ${errors.email ? 'border-red-500/50' : ''}`}
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">{content.phone}</label>
          <input
            {...register('phone')}
            placeholder={content.phonePlaceholder}
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label">{content.serviceType} *</label>
          <select
            {...register('serviceType', { required: true })}
            className={`form-input ${errors.serviceType ? 'border-red-500/50' : ''}`}
          >
            <option value="">-</option>
            {content.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">{content.pickup} *</label>
          <input
            {...register('pickup', { required: true })}
            placeholder={content.pickupPlaceholder}
            className={`form-input ${errors.pickup ? 'border-red-500/50' : ''}`}
          />
        </div>
        <div>
          <label className="form-label">{content.destination} *</label>
          <input
            {...register('destination', { required: true })}
            placeholder={content.destinationPlaceholder}
            className={`form-input ${errors.destination ? 'border-red-500/50' : ''}`}
          />
        </div>
      </div>

      {/* Row 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="form-label">{content.date}</label>
          <input
            {...register('date')}
            type="date"
            className="form-input"
            style={{ colorScheme: 'dark' }}
          />
        </div>
        <div>
          <label className="form-label">{content.passengers}</label>
          <input
            {...register('passengers')}
            type="number"
            min="1"
            placeholder={content.passengersPlaceholder}
            className="form-input"
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="form-label">{content.message}</label>
        <textarea
          {...register('message')}
          rows={5}
          placeholder={content.messagePlaceholder}
          className="form-input resize-none"
        />
      </div>

      {/* Error */}
      {status === 'error' && (
        <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded px-4 py-3">
          {content.errorMessage}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-gold w-full justify-center text-sm py-4 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {content.submitting}
          </>
        ) : (
          <>
            {content.submit}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

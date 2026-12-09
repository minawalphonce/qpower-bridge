import React, { useState } from 'react';
import { X, Zap, CheckCircle2, Building, Mail, User, Phone, MessageSquare, Sparkles } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  defaultProduct = 'QPower EV Platform',
}) => {
  const [product, setProduct] = useState(defaultProduct);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    chargerCount: '20-100',
    role: 'CPO (Charge Point Operator)',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `Demo Request: ${product}`;
    const body = [
      `Product / Solution: ${product}`,
      `Name: ${formData.name}`,
      `Work Email: ${formData.email}`,
      `Company: ${formData.company || '-'}`,
      `Number of Chargers: ${formData.chargerCount}`,
      `Role: ${formData.role}`,
      '',
      'Specific Requirements / Questions:',
      formData.notes || '-',
    ].join('\n');

    window.location.href = `mailto:contact@qpower.se?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#D4E0D8] relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 p-2 text-[#6e7a76] hover:text-[#1A2E28] rounded-full hover:bg-[#F5F7F6] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1.5 rounded-lg bg-[#e1f9ef] text-[#006356]">
                <Zap className="w-4 h-4 text-[#007e6e]" />
              </span>
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-[#006356]">
                Schedule Technical Consultation
              </span>
            </div>

            <h3 className="text-2xl font-bold text-[#1A2E28] font-headline mb-2">
              Experience QPower Solutions
            </h3>
            <p className="text-xs sm:text-sm text-[#3e4946] mb-6">
              Connect with our EV protocol architects to see a personalized live walkthrough of the QPower EV Platform, white-label apps, or roaming integration.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                  Interested Solution / Product
                </label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                >
                  <option value="QPower EV Platform">QPower EV Platform (Complete Orchestration & Fleet)</option>
                  <option value="White-label Mobile App">White-label Mobile App (iOS & Android)</option>
                  <option value="OCPI Roaming Hub Integration">OCPI Roaming Hub Integration</option>
                  <option value="OCPP / OCPI Simulators for Enterprise">Enterprise Simulators & Test Suites</option>
                  <option value="Custom EV Platform Consulting">Custom Architecture & Protocol Advisory</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Lindqvist"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Nordic Charge CPO"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                    Number of Chargers
                  </label>
                  <select
                    value={formData.chargerCount}
                    onChange={(e) => setFormData({ ...formData, chargerCount: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                  >
                    <option value="1-10">1 - 10 (Pilot)</option>
                    <option value="11-50">11 - 50</option>
                    <option value="51-200">51 - 200</option>
                    <option value="201-1000">201 - 1,000</option>
                    <option value="1000+">1,000+ (Enterprise)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A2E28] mb-1 font-mono-code">
                  Specific Requirements / Questions
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your hardware brands, roaming hub requirements, or timeline..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-[#F5F7F6] border border-[#D4E0D8] focus:ring-2 focus:ring-[#007e6e] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-[#006356] hover:bg-[#004d43] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer font-headline"
                >
                  <Zap className="w-4 h-4 text-[#a3e635]" />
                  <span>Confirm Demo Request</span>
                </button>
              </div>

              <p className="text-[11px] text-[#6e7a76] text-center">
                Strict privacy guarantee. Direct consultation with a senior protocol engineer.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-[#e1f9ef] text-[#006356] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-[#059669]" />
            </div>

            <h3 className="text-2xl font-bold text-[#1A2E28] font-headline">
              Your Email App Is Opening
            </h3>

            <p className="text-xs sm:text-sm text-[#3e4946] max-w-sm mx-auto">
              Thank you, <strong>{formData.name || 'there'}</strong>! We've pre-filled an email to our team with your request &mdash; just hit send from your mail app. If it didn't open automatically, email us directly at{' '}
              <a href="mailto:contact@qpower.se" className="underline text-[#006356]">contact@qpower.se</a>.
            </p>

            <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#D4E0D8] text-xs font-mono-code text-[#006356] max-w-sm mx-auto">
              <div>Requested: {product}</div>
              <div className="text-[#6e7a76] mt-0.5">Scale: {formData.chargerCount} Chargers</div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-[#006356] text-white text-xs font-bold"
            >
              Return to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoModal;

import React, { useState } from 'react';
import { submitInquiry } from '../firebase';

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

interface ShippingSectionProps {
  mapImageUrl?: string;
}

export default function ShippingSection({
  mapImageUrl = 'https://res.cloudinary.com/udbteywo/image/upload/v1784810955/samples/landscapes/landscape-panorama.jpg',
}: ShippingSectionProps) {
  const [specification, setSpecification] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async () => {
    if (!specification.trim()) return;
    setStatus('loading');
    try {
      // throw new Error('test error');
      await submitInquiry(specification);
      setStatus('success');
      setSpecification('');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section className="px-8 py-10 flex flex-col items-center">
      <h2 className="font-serif text-lg self-start mb-4">Ship to your front door!</h2>

      {/* Shipping info: purely informational, no address tracking/search logic */}
      <div className="bg-[#dcd4b0] rounded-xl p-6 flex flex-col items-center w-full max-w-md">
        <input
          type="text"
          placeholder="Search you address here"
          // disabled
          className="w-full rounded-md px-4 py-2 mb-4 bg-white text-sm cursor-default"
        />
        <div
          className="w-full h-40 rounded-md bg-cover bg-center"
          style={{ backgroundImage: `url(${mapImageUrl})` }}
          role="img"
          aria-label="World map"
        />
      </div>

      {/* Custom product specification: this is the part that actually submits to Firebase */}
      <div className="w-full max-w-md mt-8">
        <textarea
          value={specification}
          onChange={(e) => setSpecification(e.target.value)}
          placeholder="Write your custom product here!"
          rows={4}
          className="w-full rounded-md px-4 py-3 bg-white border border-[#dcd4b0] text-sm placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#8a7f4d]"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={status === 'loading'}
        className="mt-6 bg-[#8a7f4d] text-white px-6 py-3 rounded-full text-sm disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending...' : 'Send the custom product specification to us'}
      </button>

      {status === 'success' && (
        <p className="mt-3 text-sm text-green-700">
          Your custom product request was sent! We'll get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-700">
          Something went wrong sending your request. Please try again.
        </p>
      )}
    </section>
  );
}
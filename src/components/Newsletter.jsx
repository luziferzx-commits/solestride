import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
        {submitted ? (
          <div className="animate-in fade-in zoom-in">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              You&apos;re on the list!
            </h2>
            <p className="text-indigo-200">
              Welcome to the SoleStride family. Check your inbox for a special
              10% off welcome code.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Stay in the Loop
            </h2>
            <p className="text-indigo-200 mb-8 max-w-md mx-auto">
              Subscribe for exclusive drops, early access to sales, and a{' '}
              <span className="text-white font-semibold">10% off</span> welcome
              code.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your email"
                  className={`w-full px-5 py-4 rounded-full bg-white/15 backdrop-blur-sm border text-white placeholder-indigo-300 outline-none transition-all ${
                    error
                      ? 'border-red-400'
                      : 'border-white/20 focus:border-white/50'
                  }`}
                />
                {error && (
                  <p className="absolute -bottom-6 left-5 text-red-300 text-xs">
                    {error}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="bg-white text-indigo-700 font-semibold px-8 py-4 rounded-full hover:bg-indigo-50 transition-all hover:shadow-lg flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                Subscribe
                <Send size={16} />
              </button>
            </form>

            <p className="text-xs text-indigo-300 mt-8">
              No spam, ever. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </section>
  );
}

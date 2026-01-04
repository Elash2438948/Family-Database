import { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import familyBg from '/Images/Family.jpg';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Verify email logic would go here (backend).
        // For now, simulate success.
        setTimeout(() => {
            setSubmitted(true);
        }, 1000);
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center">
            {/* Background with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: `url(${familyBg})` }}
            >
                <div className="absolute inset-0 bg-midnight-navy/90 backdrop-blur-sm"></div>
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="bg-white dark:bg-charcoal-gray rounded-2xl shadow-2xl p-8 border border-white/10">
                    <Link to="/login" className="inline-flex items-center text-gray-500 hover:text-royal-gold mb-6 transition-colors">
                        <ArrowLeft size={16} className="mr-1" /> Back to Login
                    </Link>

                    {!submitted ? (
                        <>
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-royal-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-royal-gold">
                                    <Mail size={32} />
                                </div>
                                <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-2">Forgot Password?</h1>
                                <p className="text-gray-500 dark:text-gray-400">
                                    No worries. Enter your email and we'll send you reset instructions.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-midnight-navy focus:ring-2 focus:ring-royal-gold outline-none transition-all"
                                            placeholder="name@family.com"
                                        />
                                        <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-royal-gold text-white font-bold rounded-lg hover:bg-deep-gold shadow-lg shadow-royal-gold/20 transition-all transform hover:scale-[1.02]"
                                >
                                    Send Reset Link
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 animate-bounce">
                                <CheckCircle size={40} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Check your mail</h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-8">
                                We have sent a password reset link to <span className="font-bold text-gray-900 dark:text-white">{email}</span>.
                            </p>
                            <p className="text-sm text-gray-500 mb-8">
                                Didn't receive the email? <button onClick={() => setSubmitted(false)} className="text-royal-gold font-bold hover:underline">Click to resend</button>
                            </p>
                            <Link
                                to="/login"
                                className="block w-full py-3 bg-gray-100 dark:bg-midnight-navy text-gray-700 dark:text-gray-300 font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-charcoal-gray transition-colors"
                            >
                                Return to Login
                            </Link>
                        </div>
                    )}
                </div>

                <p className="text-center text-white/40 text-sm mt-8">
                    &copy; 2024 Nana Pokua Family Secretariat
                </p>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Phone, Lock } from 'lucide-react';
import familyBg from '/Images/Family.jpg';

export default function Register() {
    const [formData, setFormData] = useState({
        fullName: '',
        username: '',
        email: '',
        phone: '',
        password: ''
    });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate registration
        register({ name: formData.fullName, role: 'member' });
        navigate('/');
    };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div className="min-h-[90vh] flex items-center justify-center relative bg-gray-50 dark:bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
            {/* Background with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5 pointer-events-none"
                style={{ backgroundImage: `url(${familyBg})` }}
            ></div>

            <div className="max-w-lg w-full space-y-8 bg-white dark:bg-charcoal-gray p-8 rounded-2xl shadow-xl relative z-10 border border-gray-100 dark:border-gray-800">
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-serif font-bold text-royal-gold">Join the Family</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Create an account to connect with your heritage
                    </p>
                </div>

                <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <input
                                name="fullName"
                                type="text"
                                required
                                className="appearance-none rounded-lg block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold sm:text-sm"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <input
                                name="username"
                                type="text"
                                required
                                className="appearance-none rounded-lg block w-full px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold sm:text-sm"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Mail size={18} />
                            </div>
                            <input
                                name="email"
                                type="email"
                                required
                                className="appearance-none rounded-lg block w-full pl-10 px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold sm:text-sm"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Phone size={18} />
                            </div>
                            <input
                                name="phone"
                                type="tel"
                                required
                                className="appearance-none rounded-lg block w-full pl-10 px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold sm:text-sm"
                                placeholder="Telephone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Lock size={18} />
                            </div>
                            <input
                                name="password"
                                type="password"
                                required
                                className="appearance-none rounded-lg block w-full pl-10 px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold sm:text-sm"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-full text-white bg-royal-gold hover:bg-deep-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-gold transition-colors duration-300 uppercase tracking-widest shadow-lg"
                        >
                            create Account
                        </button>
                    </div>
                </form>

                <div className="text-center mt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-royal-gold hover:text-deep-gold">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

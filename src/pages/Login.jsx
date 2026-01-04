import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, ArrowRight } from 'lucide-react';
import familyBg from '/Images/Family.jpg';

export default function Login() {
    const [formData, setFormData] = useState({ identifier: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login
        login({ name: 'Nana Kwame', role: 'admin' });
        navigate('/');
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center relative bg-gray-50 dark:bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
            {/* Background with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-5 pointer-events-none"
                style={{ backgroundImage: `url(${familyBg})` }}
            ></div>

            <div className="max-w-md w-full space-y-8 bg-white dark:bg-charcoal-gray p-8 rounded-2xl shadow-xl relative z-10 border border-gray-100 dark:border-gray-800">
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-serif font-bold text-royal-gold">Welcome Back</h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Sign in to access the Family Heritage Portal
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div className="relative mb-4">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <User size={20} />
                            </div>
                            <input
                                id="identifier"
                                name="identifier"
                                type="text"
                                required
                                className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold focus:z-10 sm:text-sm"
                                placeholder="Username, Email, or Phone"
                                value={formData.identifier}
                                onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                            />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Lock size={20} />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-royal-gold focus:border-royal-gold focus:z-10 sm:text-sm"
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-royal-gold focus:ring-royal-gold border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                                Remember me
                            </label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-medium text-royal-gold hover:text-deep-gold">
                                Forgot your password?
                            </a>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-full text-white bg-royal-gold hover:bg-deep-gold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-royal-gold transition-colors duration-300 uppercase tracking-widest shadow-lg"
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                <div className="text-center mt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-bold text-royal-gold hover:text-deep-gold">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

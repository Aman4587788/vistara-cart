'use client';
import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Chrome, Twitter, Gamepad2, Diamond, Crown, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const ADMIN_EMAIL = 'admin@vistaracart.com';
const ADMIN_PASSWORD = 'Vistara@2024';
const ADMIN_SESSION_KEY = 'vistara_admin_session';

interface LoginModalProps {
    onClose: () => void;
}

interface ToggleSwitchProps {
    checked: boolean;
    onChange: () => void;
    id: string;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, id }) => {
    return (
        <label htmlFor={id} className="flex items-center cursor-pointer relative">
            <input type="checkbox" id={id} className="sr-only" checked={checked} onChange={onChange} />
            <div className={`w-10 h-6 rounded-full transition-colors duration-300 ${checked ? 'bg-[#a855f7]' : 'bg-white/20'}`}></div>
            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${checked ? 'translate-x-4' : 'translate-x-0'}`}></div>
        </label>
    );
};

export default function LoginModal({ onClose }: LoginModalProps) {
    const router = useRouter();
    const { login, register, error, clearError } = useAuth();
    const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        clearError();
        
        if (view === 'login') {
            // Admin shortcut: entering admin credentials redirects directly to /admin
            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
                onClose();
                router.push('/admin');
                setIsSubmitting(false);
                return;
            }

            const success = await login(email, password);
            if (success) {
                setIsSuccess(true);
                await new Promise(resolve => setTimeout(resolve, 500));
                onClose();
            } else {
                setIsSubmitting(false);
            }
        } else if (view === 'register') {
            const success = await register(name, email, password);
            if (success) {
                setIsSuccess(true);
                await new Promise(resolve => setTimeout(resolve, 500));
                setView('login');
                setPassword('');
                setIsSubmitting(false);
                setIsSuccess(false);
            } else {
                setIsSubmitting(false);
            }
        } else if (view === 'forgot') {
            await new Promise(resolve => setTimeout(resolve, 800));
            setIsSuccess(true);
            await new Promise(resolve => setTimeout(resolve, 500));
            console.log("Reset link sent");
            setView('login');
            setIsSubmitting(false);
            setIsSuccess(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
            <div className="absolute inset-0" onClick={onClose}></div>

            <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative p-8 md:p-10 rounded-[28px] backdrop-blur-xl bg-[#11111a]/80 border border-white/10 shadow-2xl w-full max-w-[420px] font-sans overflow-hidden"
            >
                {/* Header Section */}
                <div className="text-center mb-8 relative z-10">
                    <h2 className="text-[32px] font-bold text-white tracking-tight mb-2 uppercase">
                        {view === 'login' ? 'VISTARA' : view === 'register' ? 'CREATE ACCOUNT' : 'RESET PASSWORD'}
                    </h2>
                    <p className="text-white/80 text-[15px] mb-1">
                        {view === 'login' ? 'Your luxury collection awaits' : view === 'register' ? 'Join the luxury collection' : "We'll send recovery instructions"}
                    </p>
                    <p className="text-white/40 text-[13px] mb-3">[Secure encrypted connection]</p>
                    <div className="flex items-center justify-center gap-3 text-white/30 mt-2">
                        <Diamond size={16} />
                        <Crown size={16} />
                        <Star size={16} />
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={view}
                        initial={{ opacity: 0, x: view === 'login' ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: view === 'login' ? 20 : -20 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10"
                    >
                        {error && (
                            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[14px] text-center backdrop-blur-sm">
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            
                            {/* Name Input for Register */}
                            {view === 'register' && (
                                <div className="relative group w-full">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 transition-colors pointer-events-none group-focus-within:text-white">
                                        <Crown size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        className="w-full h-[52px] bg-white/5 border border-white/10 rounded-[14px] text-white placeholder-white/40 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all duration-300 text-[15px]"
                                        style={{ paddingLeft: '48px', paddingRight: '16px' }}
                                    />
                                </div>
                            )}

                            {/* Email Input */}
                            <div className="relative group w-full">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 transition-colors pointer-events-none group-focus-within:text-white">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full h-[52px] bg-white/5 border border-white/10 rounded-[14px] text-white placeholder-white/40 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all duration-300 text-[15px]"
                                    style={{ paddingLeft: '48px', paddingRight: '16px' }}
                                />
                            </div>

                            {/* Password Input */}
                            {view !== 'forgot' && (
                                <div className="relative group w-full">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 transition-colors pointer-events-none group-focus-within:text-white">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="w-full h-[52px] bg-white/5 border border-white/10 rounded-[14px] text-white placeholder-white/40 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all duration-300 text-[15px]"
                                        style={{ paddingLeft: '48px', paddingRight: '48px' }}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white focus:outline-none transition-colors"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            )}

                            {/* Options Row */}
                            {view === 'login' && (
                                <div className="flex items-center justify-between mt-1 mb-2">
                                    <div className="flex items-center space-x-3">
                                        <ToggleSwitch
                                            checked={remember}
                                            onChange={() => setRemember(!remember)}
                                            id="remember-me"
                                        />
                                        <label htmlFor="remember-me" className="text-[14px] text-white/90 cursor-pointer">
                                            Remember me
                                        </label>
                                    </div>
                                    <a href="#" onClick={(e) => { e.preventDefault(); setView('forgot'); }} className="text-[14px] text-white/90 hover:text-white transition-colors">
                                        Forgot password?
                                    </a>
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full h-[52px] rounded-[14px] border-none outline-none ${isSuccess
                                        ? 'bg-green-500'
                                        : 'bg-[#a855f7] hover:bg-[#9333ea]'
                                    } text-white font-semibold text-[15px] transition-colors focus:ring-2 focus:ring-[#a855f7] focus:ring-offset-2 focus:ring-offset-[#11111a] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center`}
                            >
                                {isSubmitting ? 'Processing...' : isSuccess ? 'Success' : view === 'login' ? 'Enter Vistara' : view === 'register' ? 'Create Account' : 'Send Instructions'}
                            </button>
                        </form>

                        {/* Quick Access Divider */}
                        {view === 'login' && (
                            <>
                                <div className="flex items-center gap-3 my-8">
                                    <div className="h-[1px] bg-white/10 flex-1"></div>
                                    <span className="text-[13px] text-white/50 lowercase tracking-wide">quick access via</span>
                                    <div className="h-[1px] bg-white/10 flex-1"></div>
                                </div>

                                {/* Social Logins */}
                                <div className="flex justify-between gap-3">
                                    <button type="button" className="flex-1 flex items-center justify-center h-[46px] bg-transparent border border-white/10 rounded-[12px] text-white/70 hover:bg-white/5 hover:text-white transition-all">
                                        <Chrome size={18} />
                                    </button>
                                    <button type="button" className="flex-1 flex items-center justify-center h-[46px] bg-transparent border border-white/10 rounded-[12px] text-white/70 hover:bg-white/5 hover:text-white transition-all">
                                        <Twitter size={18} />
                                    </button>
                                    <button type="button" className="flex-1 flex items-center justify-center h-[46px] bg-transparent border border-white/10 rounded-[12px] text-white/70 hover:bg-white/5 hover:text-white transition-all">
                                        <Gamepad2 size={18} />
                                    </button>
                                </div>
                            </>
                        )}

                        {/* Account Links */}
                        <p className="mt-8 text-center text-[14px] text-white/60">
                            {view === 'login' ? "Don't have an account? " : view === 'register' ? "Already have an account? " : "Remembered your password? "}
                            <a 
                                href="#" 
                                onClick={(e) => { 
                                    e.preventDefault(); 
                                    if (view === 'login') setView('register');
                                    else setView('login'); 
                                }} 
                                className="font-semibold text-white hover:text-purple-400 transition-colors"
                            >
                                {view === 'login' ? 'Create Account' : 'Sign In'}
                            </a>
                        </p>
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}

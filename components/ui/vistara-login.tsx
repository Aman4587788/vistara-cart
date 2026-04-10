'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, Twitter, Facebook } from 'lucide-react';

interface LoginFormProps {
    onSubmit: (email: string, password: string, remember: boolean) => void;
}

interface VideoBackgroundProps {
    videoUrl: string;
}

interface FormInputProps {
    icon: React.ReactNode;
    type: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}

interface SocialButtonProps {
    icon: React.ReactNode;
    name: string;
}

interface ToggleSwitchProps {
    checked: boolean;
    onChange: () => void;
    id: string;
}

// FormInput Component
const FormInput: React.FC<FormInputProps> = ({ icon, type, placeholder, value, onChange, required }) => {
    return (
        <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#3ca2fa] transition-colors duration-300">
                {icon}
            </div>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full pl-12 pr-10 py-4 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#3ca2fa]/50 focus:bg-white/10 transition-all duration-300 font-sans text-sm tracking-wide"
            />
        </div>
    );
};

// SocialButton Component
const SocialButton: React.FC<SocialButtonProps> = ({ icon, name }) => {
    return (
        <button type="button" className="flex items-center justify-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300">
            {icon}
            <span className="font-sans text-xs tracking-wider">{name}</span>
        </button>
    );
};

// ToggleSwitch Component
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, id }) => {
    return (
        <div className="relative inline-flex items-center cursor-pointer" onClick={onChange}>
            <input
                type="checkbox"
                id={id}
                className="sr-only"
                checked={checked}
                onChange={onChange}
            />
            <div className={`w-10 h-5 rounded-full transition-colors duration-300 ease-in-out ${checked ? 'bg-[#3ca2fa]' : 'bg-white/20'}`}>
                <div className={`mt-0.5 ml-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-300 ease-in-out shadow-sm ${checked ? 'transform translate-x-5' : ''}`} />
            </div>
        </div>
    );
};

// VideoBackground Component
const VideoBackground: React.FC<VideoBackgroundProps> = ({ videoUrl }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                console.error("Video autoplay failed:", error);
            });
        }
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden">
            <div className="absolute inset-0 bg-black/60 z-10 backdrop-blur-[4px]" />
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                autoPlay
                loop
                muted
                playsInline
            >
                <source src={videoUrl} type="video/mp4" />
            </video>
        </div>
    );
};

// Main LoginForm Component
const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        onSubmit(email, password, remember);
        setIsSubmitting(false);
    };

    return (
        <div className="p-10 backdrop-blur-2xl bg-[#050505]/80 border border-white/10 rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)] w-full max-w-[420px] mx-auto relative overflow-hidden">
            {/* Subtle glow effect behind the form */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#3ca2fa]/20 blur-3xl rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full pointer-events-none"></div>

            <div className="mb-10 text-center relative z-10 flex flex-col items-center">
                <h2 className="font-serif text-5xl font-light mb-1 tracking-widest text-white uppercase">
                    VISTARA
                </h2>
                <div className="font-sans text-[10px] tracking-[6px] uppercase text-white/50 mt-2">
                    Access Your Account
                </div>
                <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#3ca2fa]/50 to-transparent mx-auto mt-6"></div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
                <FormInput
                    icon={<Mail size={18} />}
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <div className="relative w-full">
                    <FormInput
                        icon={<Lock size={18} />}
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors p-1"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>

                <div className="flex items-center justify-between pt-2 w-full">
                    <div className="flex items-center space-x-3">
                        <ToggleSwitch
                            checked={remember}
                            onChange={() => setRemember(!remember)}
                            id="remember-me"
                        />
                        <label
                            htmlFor="remember-me"
                            className="text-xs font-sans text-white/60 cursor-pointer hover:text-white transition-colors"
                            onClick={() => setRemember(!remember)}
                        >
                            Remember me
                        </label>
                    </div>
                    <a href="#" className="text-xs font-sans text-white/60 hover:text-[#3ca2fa] transition-colors">
                        Forgot Password?
                    </a>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 mt-2 bg-white text-black rounded-lg font-sans text-xs tracking-[3px] font-semibold uppercase hover:bg-[#eaeaea] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 border-none outline-none shadow-lg shadow-white/5"
                >
                    {isSubmitting ? 'Authenticating...' : 'Sign In'}
                </button>
            </form>

            <div className="mt-10 relative z-10">
                <div className="relative flex items-center justify-center">
                    <div className="border-t border-white/10 absolute w-full"></div>
                    <div className="bg-[#050505] px-4 relative text-white/40 font-sans text-[10px] tracking-[2px] uppercase">
                        Or Connect With
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <SocialButton icon={<Facebook size={16} />} name="Facebook" />
                    <SocialButton icon={<Twitter size={16} />} name="Twitter" />
                </div>
            </div>

            <p className="mt-10 text-center text-xs font-sans text-white/50 relative z-10">
                New to Vistara?{' '}
                <a href="#" className="font-medium text-white hover:text-[#3ca2fa] transition-colors">
                    Create an account
                </a>
            </p>
        </div>
    );
};

// Export as default components
const LoginPage = {
    LoginForm,
    VideoBackground
};

export default LoginPage;

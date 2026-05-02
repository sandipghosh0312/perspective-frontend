import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useState } from 'react';
import { useSignIn } from '@clerk/clerk-react';

export const Route = createFileRoute('/signin')({ component: SignInPage });

function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { signIn, setActive } = useSignIn();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const result = await signIn.create({
        identifier: formData.email,
        password: formData.password,
      });
      
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        navigate({ to: "/" })
      } else {
        console.error('Sign in incomplete:', result);
        setError('Unable to complete sign in. Please try again.');
      }
    } catch (err: any) {
      console.error('Sign in error:', err);
      setError(err.errors?.[0]?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (!signIn) return;
    
    setIsGoogleLoading(true);
    setError('');
    
    try {
      await signIn.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/',
      });
    } catch (err: any) {
      console.error('Google sign in error:', err);
      setError(err.errors?.[0]?.message || 'Failed to sign in with Google');
      setIsGoogleLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center">
  {/* Animated Background Elements */}
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    {/* CHANGED: #645AE1 → #6e5548 */}
    <div className="absolute top-20 -left-20 w-72 h-72 bg-[#6e5548] rounded-full mix-blend-multiply filter blur-[120px] opacity-40"></div>
    {/* CHANGED: #8B98EC → #b79d90 */}
    <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#b79d90] rounded-full mix-blend-multiply filter blur-[120px] opacity-40 delay-1000"></div>
    {/* Floating particles - UNCHANGED */}
    {[...Array(15)].map((_, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-white/10 animate-float"
        style={{
          width: `${Math.random() * 4 + 2}px`,
          height: `${Math.random() * 4 + 2}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 10}s`,
          animationDuration: `${Math.random() * 10 + 10}s`,
        }}
      />
    ))}
  </div>

  {/* Sign In Form */}
  <div className="w-full max-w-md px-4 animate-fadeInUp">
    <div className="relative">
      {/* CHANGED: from-[#645AE1]/30 to-[#8B98EC]/30 → from-[#6e5548]/30 to-[#b79d90]/30 */}
      <div className="absolute -inset-1 bg-linear-to-r from-[#6e5548]/30 to-[#b79d90]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
      
      {/* Main Form Card - UNCHANGED */}
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
        
        {/* Logo/Brand */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10">
            <img src="/logo.svg" alt="Logo" className='w-6 h-6' />
            {/* CHANGED: text-gray-300 → text-white/60 */}
            <span className="text-sm text-white/60 font-medium">Perspective</span>
          </div>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
            Welcome back
          </h2>
          {/* CHANGED: text-[#868691] → text-white/45 */}
          <p className="text-white/45 text-sm">
            Sign in to continue exploring balanced perspectives
          </p>
        </div>

        {/* Error Message - UNCHANGED */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div className="group">
            {/* CHANGED: text-gray-300 → text-white/60 */}
            <label className="block text-white/60 text-sm font-medium mb-2">
              Email Address
            </label>
            <div className="relative">
              {/* CHANGED: text-[#868691] → text-white/25, group-focus-within:text-purple-400 → group-focus-within:text-[#b79d90] */}
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/25 group-focus-within:text-[#b79d90] transition-colors" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#8a6f5e] focus:ring-2 focus:ring-[#8a6f5e]/20 transition-all duration-300"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="group">
            {/* CHANGED: text-gray-300 → text-white/60 */}
            <label className="block text-white/60 text-sm font-medium mb-2">
              Password
            </label>
            <div className="relative">
              {/* CHANGED: text-[#868691] → text-white/25, group-focus-within:text-purple-400 → group-focus-within:text-[#b79d90] */}
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/25 group-focus-within:text-[#b79d90] transition-colors" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-white/25 focus:outline-none focus:border-[#8a6f5e] focus:ring-2 focus:ring-[#8a6f5e]/20 transition-all duration-300"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-right">
            {/* CHANGED: text-purple-400 hover:text-purple-300 → text-[#b79d90] hover:text-[#d7c3b6] */}
            <Link to="/forgot-password" className="text-xs text-[#b79d90] hover:text-[#d7c3b6] transition-colors">
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer w-full bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] border border-white/10 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#6e5548]/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 group"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            {/* CHANGED: text-[#868691] → text-white/25 */}
            <span className="px-3 bg-transparent text-white/25">Or continue with</span>
          </div>
        </div>

        {/* Google Sign In Button */}
        <button
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading}
          className="cursor-pointer w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-3 px-4 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed group"
        >
          {isGoogleLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="text-white text-sm font-medium">Continue with Google</span>
            </>
          )}
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-6">
          {/* CHANGED: text-[#868691] → text-white/45 */}
          <p className="text-white/45 text-sm">
            Don't have an account?{" "}
            {/* CHANGED: text-purple-400 hover:text-purple-300 → text-[#b79d90] hover:text-[#d7c3b6] */}
            <Link to="/signup" className="text-[#b79d90] hover:text-[#d7c3b6] font-medium transition-colors">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  </div>

  <style>{`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px) translateX(0px);
      }
      25% {
        transform: translateY(-10px) translateX(5px);
      }
      50% {
        transform: translateY(-20px) translateX(-5px);
      }
      75% {
        transform: translateY(-10px) translateX(5px);
      }
    }

    .animate-fadeInUp {
      animation: fadeInUp 0.6s ease-out forwards;
    }

    .animate-float {
      animation: float linear infinite;
    }
  `}</style>
</main>
  );
}
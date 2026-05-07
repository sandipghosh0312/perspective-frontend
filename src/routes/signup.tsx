import { useSignUp } from '@clerk/clerk-react';
import { createFileRoute, Link, useRouter } from '@tanstack/react-router';
import { ArrowRight, Eye, EyeOff, Mail, Lock, User, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export const Route = createFileRoute('/signup')({ component: SignUpPage });

function SignUpPage() {
    const { isLoaded, signUp } = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();

  if (!isLoaded || !signUp) {
  return null; // or a loader
}

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!isLoaded) return;

  setIsLoading(true);

  try {
    await signUp.create({
      firstName: formData.firstName,
      lastName: formData.lastName,
      emailAddress: formData.email,
      password: formData.password,
    });

    // Email verification step
    await signUp.prepareEmailAddressVerification({
      strategy: "email_code",
    });

    setIsSuccess(true);

    console.log("Verification code sent");
    
    // You should redirect to verification page
    router.navigate({ to: "/verify-email" });

  } catch (err) {
    console.error("Sign-up error:", err);
  } finally {
    setIsLoading(false);
  }
};

const handleGoogleSignUp = async () => {
  if (!signUp) return;

   setIsGoogleLoading(true);
  
  try {
    await signUp.authenticateWithRedirect({
      strategy: 'oauth_google',
      redirectUrl: '/sso-callback',
      redirectUrlComplete: '/',
    });
  } catch (err) {
    console.error("Google sign-up error:", err);
    setIsGoogleLoading(false);
  }
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#050505]">
  {/* Animated Background Elements - COLORS CHANGED */}
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    <div className="absolute top-20 -left-20 w-72 h-72 bg-[#6e5548] rounded-full mix-blend-multiply filter blur-[120px] opacity-40"></div>
    <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#b79d90] rounded-full mix-blend-multiply filter blur-[120px] opacity-40"></div>
  </div>

  <div className="container mx-auto px-4 py-8 md:py-12 min-h-screen flex items-center justify-center">
    <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
      
      {/* Left Side - Brand Section */}
      <div className="max-md:hidden flex-1 text-center lg:text-left animate-fadeInUp">
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
          <img src="logo.svg" alt="Logo" className='w-6 h-6' />
          <span className="text-sm text-white/60">Join the community</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="text-white">Start seeing</span>
          <br />
          <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] inline-block text-transparent bg-clip-text">
            both sides
          </span>
        </h1>
        
        <p className="text-white/55 text-lg md:text-xl mb-8 max-w-md mx-auto lg:mx-0">
          Join thousands of curious minds exploring ideas with an open mind. Get balanced perspectives on any topic.
        </p>
        
        <div className="space-y-4 max-w-sm mx-auto lg:mx-0">
          {["Break out of echo chambers", "Make informed decisions", "AI-powered balanced analysis"].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 animate-slideInRight" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="w-6 h-6 rounded-full bg-linear-to-br from-[#6e5548] to-[#b79d90] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-white/60">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="flex-1 w-full max-w-md animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
        <div className="relative">
          {/* Glass card glow effect - COLORS CHANGED */}
          <div className="absolute -inset-1 bg-linear-to-r from-[#6e5548]/30 to-[#b79d90]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
          
          {/* Main Form Card */}
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
            
            {/* Success Message */}
            {isSuccess && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#8a6f5e]/20 backdrop-blur-md border border-[#8a6f5e]/30 rounded-lg px-4 py-2 animate-slideDown z-10">
                <p className="text-[#d7c3b6] text-sm flex items-center gap-2 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" />
                  Account created successfully!
                </p>
              </div>
            )}

            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                Create an account
              </h2>
              <p className="text-white/45 text-sm">
                Start exploring balanced perspectives today
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Fields - First & Last Name Row */}
              <div className="grid grid-cols-2 gap-4">
                {/* First Name Field */}
                <div className="group">
                  <label className="block text-white/60 text-sm font-medium mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/25 group-focus-within:text-[#b79d90] transition-colors" />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#8a6f5e] focus:ring-2 focus:ring-[#8a6f5e]/20 transition-all duration-300"
                      placeholder="John"
                    />
                  </div>
                </div>

                {/* Last Name Field */}
                <div className="group">
                  <label className="block text-white/60 text-sm font-medium mb-2">
                    Last Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/25 group-focus-within:text-[#b79d90] transition-colors" />
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/25 focus:outline-none focus:border-[#8a6f5e] focus:ring-2 focus:ring-[#8a6f5e]/20 transition-all duration-300"
                      placeholder="Doe"
                    />
                  </div>
                </div>
              </div>

              {/* Email Field */}
              <div className="group">
                <label className="block text-white/60 text-sm font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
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
                <label className="block text-white/60 text-sm font-medium mb-2">
                  Password
                </label>
                <div className="relative">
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

              {/* Password Hint */}
              <p className="text-white/25 text-xs">
                Must be at least 8 characters
              </p>

              <div id="clerk-captcha" data-cl-theme="dark" className="my-4 flex justify-center"
/>

              {/* Submit Button - COLORS CHANGED */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-linear-to-br from-[#4a372d] via-[#2a211d] to-[#111111] border border-white/10 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#6e5548]/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 group"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Get started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <button
                onClick={handleGoogleSignUp}
                disabled={isGoogleLoading}
                className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 transition-all hover:bg-white/10 cursor-pointer"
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
              <span className="text-white text-sm font-medium">Sign up with Google</span>
            </>
          )}
              </button>

              {/* Terms - COLORS CHANGED */}
              <p className="text-center text-white/25 text-xs">
                By signing up, you agree to our{" "}
                <Link to="/terms-of-service" className="text-[#b79d90] hover:text-[#d7c3b6] transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/privacy-policy" className="text-[#b79d90] hover:text-[#d7c3b6] transition-colors">
                  Privacy Policy
                </Link>
              </p>
            </form>

            {/* Sign In Link - COLORS CHANGED */}
            <div className="mt-6 text-center pt-6 border-t border-white/10">
              <p className="text-white/45 text-sm">
                Already have an account?{" "}
                <Link to="/signin" className="text-[#b79d90] hover:text-[#d7c3b6] font-medium transition-colors">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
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

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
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

    .animate-slideInRight {
      animation: slideInRight 0.5s ease-out forwards;
      opacity: 0;
    }

    .animate-slideDown {
      animation: slideDown 0.3s ease-out forwards;
    }

    .animate-float {
      animation: float linear infinite;
    }
  `}</style>
</main>
  );
}

// {/* <main className="min-h-screen relative overflow-hidden">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
//         <div className="absolute top-20 -left-20 w-72 h-72 bg-[#645AE1] rounded-full mix-blend-multiply filter blur-[120px] opacity-40"></div>
//         <div className="absolute bottom-20 -right-20 w-80 h-80 bg-[#8B98EC] rounded-full mix-blend-multiply filter blur-[120px] opacity-40"></div>
        
        
//         {/* Floating particles */}
//         {[...Array(20)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full bg-white/10 animate-float"
//             style={{
//               width: `${Math.random() * 4 + 2}px`,
//               height: `${Math.random() * 4 + 2}px`,
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 10}s`,
//               animationDuration: `${Math.random() * 10 + 10}s`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="container mx-auto px-4 py-8 md:py-12 min-h-screen flex items-center justify-center">
//         <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          
//           {/* Left Side - Brand Section */}
//           <div className="max-md:hidden flex-1 text-center lg:text-left animate-fadeInUp">
//             <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
//               <img src="logo.svg" alt="Logo" className='w-6 h-6' />
//               <span className="text-sm text-gray-300">Join the community</span>
//             </div>
            
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//               <span className="text-white">Start seeing</span>
//               <br />
//               <span className="bg-linear-to-r from-[#B8A6F4] to-[#9B87D1] inline-block text-transparent bg-clip-text">
//                 both sides
//               </span>
//             </h1>
            
//             <p className="text-[#868691] text-lg md:text-xl mb-8 max-w-md mx-auto lg:mx-0">
//               Join thousands of curious minds exploring ideas with an open mind. Get balanced perspectives on any topic.
//             </p>
            
//             <div className="space-y-4 max-w-sm mx-auto lg:mx-0">
//               {["Break out of echo chambers", "Make informed decisions", "AI-powered balanced analysis"].map((feature, idx) => (
//                 <div key={idx} className="flex items-center gap-3 animate-slideInRight" style={{ animationDelay: `${idx * 0.1}s` }}>
//                   <div className="w-6 h-6 rounded-full bg-linear-to-br from-[#645AE1] to-[#8B98EC] flex items-center justify-center">
//                     <CheckCircle2 className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-gray-300">{feature}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Side - Sign Up Form */}
//           <div className="flex-1 w-full max-w-md animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
//             <div className="relative">
//               {/* Glass card glow effect */}
//               <div className="absolute -inset-1 bg-linear-to-r from-[#645AE1]/30 to-[#8B98EC]/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
              
//               {/* Main Form Card */}
//               <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl transform transition-all duration-500 hover:scale-[1.02]">
                
//                 {/* Success Message */}
//                 {isSuccess && (
//                   <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500/20 backdrop-blur-md border border-green-500/30 rounded-lg px-4 py-2 animate-slideDown z-10">
//                     <p className="text-green-300 text-sm flex items-center gap-2 whitespace-nowrap">
//                       <CheckCircle2 className="w-4 h-4" />
//                       Account created successfully!
//                     </p>
//                   </div>
//                 )}

//                 <div className="text-center mb-6">
//                   <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
//                     Create an account
//                   </h2>
//                   <p className="text-[#868691] text-sm">
//                     Start exploring balanced perspectives today
//                   </p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-5">
//                   {/* Name Fields - First & Last Name Row */}
//                   <div className="grid grid-cols-2 gap-4">
//                     {/* First Name Field */}
//                     <div className="group">
//                       <label className="block text-gray-300 text-sm font-medium mb-2">
//                         First Name
//                       </label>
//                       <div className="relative">
//                         <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#868691] group-focus-within:text-purple-400 transition-colors" />
//                         <input
//                           type="text"
//                           name="firstName"
//                           value={formData.firstName}
//                           onChange={handleChange}
//                           required
//                           className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
//                           placeholder="John"
//                         />
//                       </div>
//                     </div>

//                     {/* Last Name Field */}
//                     <div className="group">
//                       <label className="block text-gray-300 text-sm font-medium mb-2">
//                         Last Name
//                       </label>
//                       <div className="relative">
//                         <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#868691] group-focus-within:text-purple-400 transition-colors" />
//                         <input
//                           type="text"
//                           name="lastName"
//                           value={formData.lastName}
//                           onChange={handleChange}
//                           required
//                           className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
//                           placeholder="Doe"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Email Field */}
//                   <div className="group">
//                     <label className="block text-gray-300 text-sm font-medium mb-2">
//                       Email Address
//                     </label>
//                     <div className="relative">
//                       <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#868691] group-focus-within:text-purple-400 transition-colors" />
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
//                         placeholder="you@example.com"
//                       />
//                     </div>
//                   </div>

//                   {/* Password Field */}
//                   <div className="group">
//                     <label className="block text-gray-300 text-sm font-medium mb-2">
//                       Password
//                     </label>
//                     <div className="relative">
//                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#868691] group-focus-within:text-purple-400 transition-colors" />
//                       <input
//                         type={showPassword ? "text" : "password"}
//                         name="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         required
//                         className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-[#868691] focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
//                         placeholder="••••••••"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowPassword(!showPassword)}
//                         className="absolute right-3 top-1/2 -translate-y-1/2 text-[#868691] hover:text-white transition-colors"
//                       >
//                         {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </button>
//                     </div>
//                   </div>

//                   {/* Password Hint */}
//                   <p className="text-[#868691] text-xs">
//                     Must be at least 8 characters
//                   </p>

//                   {/* Submit Button */}
//                   <button
//                     type="submit"
//                     disabled={isLoading}
//                     className="w-full bg-linear-to-r from-[#645AE1] to-[#8B98EC] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 group"
//                   >
//                     {isLoading ? (
//                       <>
//                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         Creating account...
//                       </>
//                     ) : (
//                       <>
//                         Get started
//                         <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                       </>
//                     )}
//                   </button>

//                   <button
//             onClick={handleGoogleSignUp}
//             className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 transition-all hover:bg-white/10 cursor-pointer"
//           >
//             <svg className="w-5 h-5" viewBox="0 0 24 24">
//               <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
//               <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
//               <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
//               <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
//             </svg>
//             <span className="text-white text-sm">Sign up with Google</span>
//           </button>

//                   {/* Terms */}
//                   <p className="text-center text-[#868691] text-xs">
//                     By signing up, you agree to our{" "}
//                     <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">
//                       Terms of Service
//                     </a>{" "}
//                     and{" "}
//                     <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors">
//                       Privacy Policy
//                     </a>
//                   </p>
//                 </form>

//                 {/* Sign In Link */}
//                 <div className="mt-6 text-center pt-6 border-t border-white/10">
//                   <p className="text-[#868691] text-sm">
//                     Already have an account?{" "}
//                     <Link to="/signin" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">
//                       Sign in
//                     </Link>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes float {
//           0%, 100% {
//             transform: translateY(0px) translateX(0px);
//           }
//           25% {
//             transform: translateY(-10px) translateX(5px);
//           }
//           50% {
//             transform: translateY(-20px) translateX(-5px);
//           }
//           75% {
//             transform: translateY(-10px) translateX(5px);
//           }
//         }

//         .animate-fadeInUp {
//           animation: fadeInUp 0.6s ease-out forwards;
//         }

//         .animate-slideInRight {
//           animation: slideInRight 0.5s ease-out forwards;
//           opacity: 0;
//         }

//         .animate-slideDown {
//           animation: slideDown 0.3s ease-out forwards;
//         }

//         .animate-float {
//           animation: float linear infinite;
//         }
//       `}</style>
//     </main> */}
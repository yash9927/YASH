// pages/auth/LoginPage.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ChevronLeft, ChevronRight, ArrowUpRight, Zap, Star } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useAuth } from '../../lib/hooks/useAuth';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

// PLACEHOLDER SET — swap each URL for your real Excel-linked photos.
// Keep the array at 5–6 entries; nothing else needs to change.
const SHOWCASE_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80&auto=format&fit=crop",
    caption: "Modern estate, Beverly Hills",
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop",
    caption: "Luxury living room, Manhattan",
  },
  {
    url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80&auto=format&fit=crop",
    caption: "Villa with infinity pool, Malibu",
  },
  {
    url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80&auto=format&fit=crop",
    caption: "Chef's kitchen, Austin",
  },
  {
    url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80&auto=format&fit=crop",
    caption: "Skyline residence, Miami",
  },
  {
    url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop",
    caption: "Glass house, Aspen",
  },
];

const AUTOPLAY_MS = 5000;

function ShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((next: number) => {
    setIndex(() => (next + SHOWCASE_IMAGES.length) % SHOWCASE_IMAGES.length);
  }, []);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(timerRef.current || undefined);
  }, [index, go]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const shiftX = useTransform(sx, [-1, 1], [-14, 14]);
  const shiftY = useTransform(sy, [-1, 1], [-10, 10]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  return (
    <div className="relative w-full h-full overflow-hidden" onMouseMove={handleMove}>
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Ken Burns zoom */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: AUTOPLAY_MS / 1000 + 1.1, ease: 'linear' }}
            style={{ x: shiftX, y: shiftY }}
            className="absolute inset-0 bg-cover bg-center"
          // eslint-disable-next-line react/forbid-dom-props
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${SHOWCASE_IMAGES[index].url})` }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Brand gradient + lighting overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(155deg, rgba(46,15,92,0.7) 0%, rgba(91,33,182,0.42) 40%, rgba(217,70,168,0.4) 100%)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '26px 26px' }}
      />

      {/* Prev / Next controls */}
      <button
        onClick={() => go(index - 1)}
        aria-label="Previous"
        className="absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/85 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next"
        className="absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/85 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Caption */}
      <div className="absolute top-9 left-9 right-9 z-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={SHOWCASE_IMAGES[index].caption}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.4 }}
            className="text-white/75 text-[13px] font-medium tracking-wide"
          >
            {SHOWCASE_IMAGES[index].caption}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Indicator dots */}
      <div className="absolute bottom-9 left-9 flex items-center gap-1.5 z-10">
        {SHOWCASE_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="h-1.5 rounded-full transition-all duration-300"
            style={{
              width: i === index ? 22 : 6,
              backgroundColor: i === index ? '#fff' : 'rgba(255,255,255,0.4)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    const { error } = await signIn(data.email, data.password);
    if (error) {
      setError('root', { message: 'Invalid email or password' });
      return;
    }
    navigate('/app');
  };

  return (
    <div className="fixed inset-0 z-40 overflow-hidden font-body flex items-center justify-center p-3 sm:p-5 lg:p-7 bg-[#F3F1ED]">
      <div className="absolute inset-0">
        <div
          className="absolute -top-[18%] -left-[8%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-[0.2]"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 65%)' }}
        />
        <div
          className="absolute -bottom-[20%] -right-[8%] w-[55%] h-[55%] rounded-full blur-[140px] opacity-[0.16]"
          style={{ background: 'radial-gradient(circle, #D946A8 0%, transparent 65%)' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full h-full max-w-[1360px] max-h-[880px] rounded-[28px] overflow-hidden shadow-[0_40px_100px_-24px_rgba(76,29,149,0.22)] flex flex-col lg:flex-row bg-white"
      >
        {/* LEFT: floating auth card */}
        <div className="w-full lg:w-[46%] flex flex-col justify-between p-8 sm:p-12 lg:p-14 overflow-y-auto">
          <div className="flex-1 flex flex-col justify-center max-w-[380px] mx-auto w-full">
            <div className="flex items-center gap-2 mb-10">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-semibold text-[15px] tracking-tight text-[#18151F]">
                REA Platform
              </span>
            </div>

            <h1 className="text-[34px] leading-[1.15] font-display font-semibold text-[#18151F] tracking-tight">
              Welcome back
            </h1>
            <p className="text-[#8A8494] text-[14.5px] mt-3 mb-9 leading-relaxed">
              Sign in to pick up your leads exactly where you left them.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
              <div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-[#A39EAD] pointer-events-none" />
                  <Input
                    type="email"
                    placeholder="Email address"
                    {...register('email')}
                    className="w-full !pl-11 h-[52px] text-[14.5px] rounded-xl border-black/[0.08] bg-[#FAFAF9] focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-500/[0.08] transition-all duration-200"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-[12.5px] mt-1.5 ml-1">{errors.email.message}</p>}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[17px] h-[17px] text-[#A39EAD] pointer-events-none" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    {...register('password')}
                    className="w-full !pl-11 !pr-11 h-[52px] text-[14.5px] rounded-xl border-black/[0.08] bg-[#FAFAF9] focus:bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-500/[0.08] transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A39EAD] hover:text-[#6B6675] transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-[17px] h-[17px]" /> : <Eye className="w-[17px] h-[17px]" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-[12.5px] mt-1.5 ml-1">{errors.password.message}</p>}
              </div>

              <div className="flex justify-end pt-0.5">
                <Link to="/forgot-password" className="text-[13px] font-medium text-violet-600 hover:text-violet-700 transition-colors">
                  Forgot password?
                </Link>
              </div>

              {errors.root && (
                <p className="text-red-500 text-[13px] bg-red-50 border border-red-100 rounded-xl px-3.5 py-2.5">
                  {errors.root.message}
                </p>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  size="xl"
                  isLoading={isSubmitting}
                  className="w-full h-[52px] text-[14.5px] rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 shadow-[0_8px_20px_-6px_rgba(124,58,237,0.4)] border-0"
                >
                  {isSubmitting ? 'Signing in…' : 'Sign in'}
                </Button>
              </div>

              <div className="flex items-center gap-3 py-1.5">
                <div className="flex-1 h-px bg-black/[0.07]" />
                <span className="text-[12px] text-[#A39EAD] uppercase tracking-wide">or</span>
                <div className="flex-1 h-px bg-black/[0.07]" />
              </div>

              {/* Not wired: no Google OAuth handler exists in useAuth yet. */}
              <button
                type="button"
                disabled
                title="Google sign-in isn't connected yet"
                className="w-full h-[52px] rounded-xl border border-black/[0.08] flex items-center justify-center gap-2.5 text-[14px] font-medium text-[#6B6675] opacity-50 cursor-not-allowed"
              >
                <svg width="17" height="17" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.56 2.7-3.87 2.7-6.62z" /><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18z" /><path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33z" /><path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58z" /></svg>
                Continue with Google
              </button>
            </form>

            <p className="text-[13px] text-[#8A8494] mt-8 text-center">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#18151F] font-medium hover:text-violet-600 transition-colors">
                Sign up
              </Link>
            </p>
          </div>

          <div className="flex items-center gap-3 pt-8 mt-8 border-t border-black/[0.06] max-w-[380px] mx-auto w-full">
            <div className="flex -space-x-2.5">
              {['bg-violet-400', 'bg-fuchsia-400', 'bg-amber-400'].map((c, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white`} />
              ))}
            </div>
            <div className="flex-1">
              <p className="text-[13px] font-medium text-[#18151F]">Trusted by 200+ agents</p>
              <p className="text-[11.5px] text-[#A39EAD]">Nationwide, closing more every day</p>
            </div>
            <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-[#6B6675]">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* RIGHT: premium showcase */}
        <div className="hidden lg:block w-[58%] relative">
          <ShowcaseCarousel />

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute top-24 right-9 z-10 rounded-2xl bg-white/[0.12] backdrop-blur-md border border-white/20 px-5 py-4"
          >
            <p className="text-white/70 text-[11.5px] font-medium tracking-wide uppercase mb-1">Response time</p>
            <p className="text-white text-[24px] font-display font-semibold leading-none">8 sec</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="absolute top-[168px] right-9 z-10 rounded-2xl bg-white/[0.12] backdrop-blur-md border border-white/20 px-5 py-4"
          >
            <p className="text-white/70 text-[11.5px] font-medium tracking-wide uppercase mb-1">Showings booked</p>
            <p className="text-white text-[24px] font-display font-semibold leading-none">12,400+</p>
          </motion.div>

          {/* Assistant status card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute bottom-[124px] left-9 right-9 z-10 rounded-2xl bg-white/[0.12] backdrop-blur-md border border-white/20 p-5"
          >
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-300" />
                </span>
                <span className="text-white text-[13.5px] font-medium">Assistant is live</span>
              </div>
              <div className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center text-white/80">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
            <p className="text-white/75 text-[13px] leading-relaxed">
              Responding to inbound leads and booking showings in real time.
            </p>
          </motion.div>

          {/* Testimonial card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="absolute bottom-9 left-9 right-9 z-10 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 p-4 flex items-center gap-3.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.3)]"
          >
            <div className="flex -space-x-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 border-2 border-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 mb-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[#18151F] text-[12.5px] leading-snug truncate">
                "We stopped losing leads to slow replies overnight." — Priya S., Broker
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

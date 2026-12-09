import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, UserPlus } from 'lucide-react';
import { useAuth } from '../../lib/hooks/useAuth';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { AuthLayout } from '../../layouts/AuthLayout';

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignupFormData = z.infer<typeof signupSchema>;

export function SignupPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    const { error } = await signUp(data.email, data.password);
    if (error) {
      setError('root', {
        message: error.message || 'Failed to create account',
      });
      return;
    }
    navigate('/onboarding');
  };

  return (
    <AuthLayout>
      <div className="flex flex-col justify-between min-h-full h-full">
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-10">
            <div className="w-14 h-14 gradient-bg text-white rounded-2xl flex items-center justify-center shadow-soft mb-8">
              <UserPlus className="w-7 h-7" />
            </div>
            <h1 className="text-4xl font-display font-bold text-text-primary tracking-tight">Create Account</h1>
            <p className="text-text-secondary mt-3 text-lg">Get started with Real Estate Automation</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Input
                type="email"
                placeholder="Email address"
                icon={<Mail className="w-5 h-5" />}
                {...register('email')}
                className="w-full text-base"
              />
              {errors.email && (
                <p className="text-danger text-sm mt-2">{errors.email.message}</p>
              )}
            </div>

            <div>
              <Input
                type="password"
                placeholder="Password"
                icon={<Lock className="w-5 h-5" />}
                {...register('password')}
                className="w-full text-base"
              />
              {errors.password && (
                <p className="text-danger text-sm mt-2">{errors.password.message}</p>
              )}
            </div>

            <div>
              <Input
                type="password"
                placeholder="Confirm Password"
                icon={<Lock className="w-5 h-5" />}
                {...register('confirmPassword')}
                className="w-full text-base"
              />
              {errors.confirmPassword && (
                <p className="text-danger text-sm mt-2">{errors.confirmPassword.message}</p>
              )}
            </div>

            {errors.root && (
              <p className="text-danger text-sm">{errors.root.message}</p>
            )}

            <div className="pt-4">
              <Button
                type="submit"
                size="xl"
                className="w-full text-base h-14"
                isLoading={isSubmitting}
              >
                {isSubmitting ? 'Creating account...' : 'Sign Up'}
              </Button>
            </div>
          </form>

          <p className="text-sm text-text-secondary mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:text-primary-hover hover:underline transition-all">
              Sign in
            </Link>
          </p>
        </div>

        {/* Bottom anchored footer */}
        <div className="mt-12 pt-8 border-t border-border/50 text-sm text-text-secondary/70">
          <p>Trusted by 200+ agents nationwide.</p>
        </div>
      </div>
    </AuthLayout>
  );
}

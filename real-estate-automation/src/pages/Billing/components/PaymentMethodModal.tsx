
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  cardNumber: z.string().min(16, 'Invalid card number'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Format MM/YY required'),
  cvv: z.string().min(3, 'Invalid CVV'),
  address: z.string().min(5, 'Address required'),
  city: z.string().min(2, 'City required'),
  zip: z.string().min(4, 'ZIP code required'),
});

type FormData = z.infer<typeof schema>;

interface PaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: FormData) => void;
}

export function PaymentMethodModal({ isOpen, onClose, onSuccess }: PaymentMethodModalProps) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  if (!isOpen) return null;

  const onSubmit = (data: FormData) => {
    onSuccess(data);
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-surface border border-border/50 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 border-b border-border/50">
            <h2 className="text-lg font-bold text-text-primary">Add Payment Method</h2>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
            
            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1">Cardholder Name</label>
              <input 
                {...register('name')}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                placeholder="Jane Doe"
              />
              {errors.name && <p className="text-xs text-danger mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1">Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input 
                  {...register('cardNumber')}
                  className="w-full pl-9 pr-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="0000 0000 0000 0000"
                />
              </div>
              {errors.cardNumber && <p className="text-xs text-danger mt-1">{errors.cardNumber.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-secondary mb-1">Expiry Date</label>
                <input 
                  {...register('expiry')}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="MM/YY"
                />
                {errors.expiry && <p className="text-xs text-danger mt-1">{errors.expiry.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-secondary mb-1">CVV</label>
                <input 
                  {...register('cvv')}
                  type="password"
                  className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  placeholder="123"
                  maxLength={4}
                />
                {errors.cvv && <p className="text-xs text-danger mt-1">{errors.cvv.message}</p>}
              </div>
            </div>

            <hr className="border-border/50 my-4" />

            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-1">Billing Address</label>
              <input 
                {...register('address')}
                className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none mb-3"
                placeholder="123 Main St"
              />
              {errors.address && <p className="text-xs text-danger mt-1 -mt-2 mb-2">{errors.address.message}</p>}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input 
                    {...register('city')}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    placeholder="City"
                  />
                  {errors.city && <p className="text-xs text-danger mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <input 
                    {...register('zip')}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    placeholder="ZIP Code"
                  />
                  {errors.zip && <p className="text-xs text-danger mt-1">{errors.zip.message}</p>}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-primary bg-surface border border-border rounded-lg hover:bg-surface-hover transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-sm font-medium text-bg bg-primary rounded-lg hover:bg-primary-hover transition-colors">
                Save Card
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

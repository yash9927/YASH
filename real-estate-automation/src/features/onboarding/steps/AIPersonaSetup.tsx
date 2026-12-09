import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../../../components/ui/input';

const aiPersonaSchema = z.object({
  name: z.string().min(1, 'Assistant name is required'),
  tone: z.enum(['formal', 'friendly', 'casual'], {
    error: 'Please select a tone',
  }),
  description: z.string().min(10, 'Please provide a brief description (at least 10 characters)'),
});

type AIPersonaFormData = z.infer<typeof aiPersonaSchema>;

interface AIPersonaSetupProps {
  onValidationChange: (isValid: boolean) => void;
}

export function AIPersonaSetup({ onValidationChange }: AIPersonaSetupProps) {
  const {
    register,
    formState: { errors, isValid },
  } = useForm<AIPersonaFormData>({
    resolver: zodResolver(aiPersonaSchema),
    mode: 'onChange',
    defaultValues: {
      tone: 'friendly',
    },
  });

  useEffect(() => {
    onValidationChange(isValid);
  }, [isValid, onValidationChange]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-display text-text-primary">AI Persona Setup</h2>
        <p className="text-text-secondary">Configure your AI assistant's personality</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Assistant Name
          </label>
          <Input
            type="text"
            placeholder="e.g., RealtyAI, HomeHelper"
            {...register('name')}
            className="w-full"
          />
          {errors.name && (
            <p className="text-danger text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Tone
          </label>
          <select
            {...register('tone')}
            className="w-full bg-surface border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="formal">Formal</option>
            <option value="friendly">Friendly</option>
            <option value="casual">Casual</option>
          </select>
          {errors.tone && (
            <p className="text-danger text-sm mt-1">{errors.tone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Brief Description
          </label>
          <textarea
            {...register('description')}
            placeholder="Describe your listings, business, and how the AI should assist..."
            className="w-full bg-surface border border-border rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
          />
          {errors.description && (
            <p className="text-danger text-sm mt-1">{errors.description.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { ConnectLeadSources } from './steps/ConnectLeadSources';
import { ConnectCalendar } from './steps/ConnectCalendar';
import { AIPersonaSetup } from './steps/AIPersonaSetup';

type Step = 0 | 1 | 2;

export function OnboardingWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>(0);
  const [stepValid, setStepValid] = useState(false);

  const steps = [
    { id: 0, title: 'Connect Lead Sources', component: ConnectLeadSources },
    { id: 1, title: 'Connect Calendar', component: ConnectCalendar },
    { id: 2, title: 'AI Persona Setup', component: AIPersonaSetup },
  ];

  const CurrentStepComponent = steps[currentStep].component;

  const handleContinue = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => (prev + 1) as Step);
      setStepValid(false);
    } else {
      navigate('/app');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => (prev - 1) as Step);
      setStepValid(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-medium
                    ${index < currentStep ? 'bg-success text-bg' : ''}
                    ${index === currentStep ? 'bg-primary text-bg' : ''}
                    ${index > currentStep ? 'bg-surface border border-border text-text-secondary' : ''}
                  `}
                >
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <span
                  className={`
                    text-xs mt-1 text-center
                    ${index <= currentStep ? 'text-text-primary' : 'text-text-secondary'}
                  `}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`
                    flex-1 h-0.5 mx-2
                    ${index < currentStep ? 'bg-success' : 'bg-border'}
                  `}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface border-border border rounded-lg shadow-card p-6">
        <CurrentStepComponent onValidationChange={setStepValid} />
      </div>

      <div className="flex justify-between mt-6">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!stepValid}
        >
          {currentStep === steps.length - 1 ? 'Finish' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
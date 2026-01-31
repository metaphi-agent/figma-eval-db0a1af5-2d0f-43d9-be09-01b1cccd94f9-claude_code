import React from 'react';
import { CheckIcon } from '../ui/Icons';

interface Step {
  id: string;
  label: string;
}

interface ProgressStepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export const ProgressStepper: React.FC<ProgressStepperProps> = ({
  steps,
  currentStep,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            {/* Step */}
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
                  transition-colors duration-200
                  ${isCompleted
                    ? 'bg-[#10B981] text-white'
                    : isCurrent
                      ? 'bg-[#1A1A1A] text-white'
                      : 'bg-[#E8E8E8] text-[#808080]'
                  }
                `}
              >
                {isCompleted ? (
                  <CheckIcon size={14} color="white" />
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={`
                  mt-1 text-xs font-medium
                  ${isCurrent || isCompleted ? 'text-[#1A1A1A]' : 'text-[#808080]'}
                `}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {!isLast && (
              <div
                className={`
                  flex-1 h-0.5 mx-2 mt-[-12px]
                  ${isCompleted ? 'bg-[#10B981]' : 'bg-[#E8E8E8]'}
                `}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProgressStepper;

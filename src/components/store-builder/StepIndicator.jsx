"use client";

import React from 'react';
import { Check } from 'lucide-react';

const StepIndicator = ({ currentStep }) => {
  const steps = [
    "Select campaign settings",
    "Create an ad group",
    "Create an ad",
    "Create an ad"
  ];

  return (
    <div className="w-full flex flex-wrap lg:flex-nowrap items-center gap-y-4 mb-8">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <React.Fragment key={index}>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[#F9FAFB] text-xs font-bold transition-all duration-300
                  ${stepNumber === 1 || isCompleted
                    ? 'bg-[#00B67A]'
                    : 'bg-[#93A3B4]'}
                `}
              >
                {stepNumber === 1 || isCompleted ? <Check size={14} strokeWidth={3.5} /> : stepNumber}
              </div>
              <span className={`text-[14px] font-medium whitespace-nowrap transition-colors duration-300
                ${stepNumber === 1 || isCompleted ? 'text-[#1F2937]' : 'text-[#93A3B4]'}
              `}>
                {step}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div className="hidden lg:block flex-1 mx-4 h-[2px] bg-[#E5E7EB] min-w-[20px]">
                <div
                  className={`h-full bg-[#00B67A] transition-all duration-500 ${isCompleted ? 'w-full' : 'w-0'}`}
                ></div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StepIndicator;

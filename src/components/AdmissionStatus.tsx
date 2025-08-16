import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ClipboardCheck, Clock, Users, FileText, CheckCircle, 
  XCircle, AlertTriangle, HelpCircle, ChevronRight
} from 'lucide-react';
import { AdmissionStatus as AdmissionStatusType } from '../types';

interface AdmissionStatusProps {
  status: AdmissionStatusType;
}

export function AdmissionStatus({ status }: AdmissionStatusProps) {
  const [activeStep, setActiveStep] = useState<string | null>(null);

  const getStatusColor = (currentStatus: string) => {
    switch (currentStatus) {
      case 'Accepted':
        return 'text-[#00A86B]';
      case 'Rejected':
        return 'text-[#FF5A36]';
      case 'Under Review':
        return 'text-[#FFE145]';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusIcon = (currentStatus: string) => {
    switch (currentStatus) {
      case 'Accepted':
        return <CheckCircle className="w-5 h-5 text-[#00A86B]" />;
      case 'Rejected':
        return <XCircle className="w-5 h-5 text-[#FF5A36]" />;
      case 'Under Review':
        return <AlertTriangle className="w-5 h-5 text-[#FFE145]" />;
      default:
        return <HelpCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <div className="flex items-center mb-6">
        <ClipboardCheck className="w-6 h-6 text-[#FFE145] mr-2" />
        <h3 className="text-xl font-semibold text-[#FFE145]">Admission Status</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#222222] p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Application Status</span>
            <div className="flex items-center">
              {getStatusIcon(status.applicationStatus)}
            </div>
          </div>
          <p className={`text-lg font-semibold ${getStatusColor(status.applicationStatus)}`}>
            {status.applicationStatus}
          </p>
        </div>

        <div className="bg-[#222222] p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Last Date</span>
            <Clock className="w-4 h-4 text-[#FFE145]" />
          </div>
          <p className="text-lg font-semibold text-white">
            {new Date(status.lastDate).toLocaleDateString()}
          </p>
        </div>

        <div className="bg-[#222222] p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Available Seats</span>
            <Users className="w-4 h-4 text-[#00A86B]" />
          </div>
          <p className="text-lg font-semibold text-[#00A86B]">
            {status.availableSeats}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-lg font-semibold mb-4">Required Documents</h4>
          <div className="space-y-2">
            {status.requiredDocuments.map((document, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 bg-[#333333] rounded"
              >
                <div className="flex items-center">
                  <FileText className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-sm">{document}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#222222] p-4 rounded-lg">
          <h4 className="text-lg font-semibold mb-4">Next Steps</h4>
          <div className="space-y-4">
            {status.nextSteps.map((step, index) => (
              <motion.div
                key={index}
                className={`p-4 rounded-lg transition-colors ${
                  activeStep === step
                    ? 'bg-[#333333]'
                    : 'bg-[#2a2a2a] hover:bg-[#333333]'
                }`}
                onClick={() => setActiveStep(activeStep === step ? null : step)}
              >
                <div className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-6 h-6 rounded-full bg-[#444444] flex items-center justify-center mr-3">
                      <span className="text-sm">{index + 1}</span>
                    </div>
                    <span>{step}</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-gray-400 transform transition-transform ${
                      activeStep === step ? 'rotate-90' : ''
                    }`}
                  />
                </div>
                {activeStep === step && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pl-9 text-sm text-gray-400"
                  >
                    Additional information and instructions for this step will be displayed here.
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
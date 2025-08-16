import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface FeeCalculatorProps {
  initialAdmissionFee?: number;
  initialMonthlyFee?: number;
}

export function FeeCalculator({ initialAdmissionFee = 0, initialMonthlyFee = 0 }: FeeCalculatorProps) {
  const [totalCost, setTotalCost] = useState(0);
  const [currentInvestment, setCurrentInvestment] = useState(0);
  const [inflation, setInflation] = useState(3.5);
  const [yearsRemaining, setYearsRemaining] = useState(0);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [monthlyInvestmentNeeded, setMonthlyInvestmentNeeded] = useState(0);
  const [futureValue, setFutureValue] = useState(0);

  useEffect(() => {
    calculateInvestment();
  }, [totalCost, currentInvestment, inflation, yearsRemaining, expectedReturn]);

  const calculateInvestment = () => {
    // Calculate future cost with inflation
    const futureEducationCost = totalCost * Math.pow(1 + inflation / 100, yearsRemaining);
    
    // Calculate future value of current investment
    const futureValueOfCurrent = currentInvestment * Math.pow(1 + expectedReturn / 100, yearsRemaining);
    setFutureValue(futureValueOfCurrent);
    
    // Calculate required monthly investment
    const monthsRemaining = yearsRemaining * 12;
    const monthlyRate = expectedReturn / 100 / 12;
    const remainingAmount = futureEducationCost - futureValueOfCurrent;
    
    if (monthsRemaining > 0) {
      const monthlyInvestment = (remainingAmount * monthlyRate) / 
        (Math.pow(1 + monthlyRate, monthsRemaining) - 1);
      setMonthlyInvestmentNeeded(monthlyInvestment);
    }
  };

  const lineChartData = {
    labels: Array.from({ length: yearsRemaining + 1 }, (_, i) => `Year ${i}`),
    datasets: [
      {
        label: 'Investment Growth',
        data: Array.from({ length: yearsRemaining + 1 }, (_, i) => 
          currentInvestment * Math.pow(1 + expectedReturn / 100, i)
        ),
        borderColor: '#00A86B',
        tension: 0.4,
      },
      {
        label: 'Education Cost',
        data: Array.from({ length: yearsRemaining + 1 }, (_, i) =>
          totalCost * Math.pow(1 + inflation / 100, i)
        ),
        borderColor: '#FF5A36',
        tension: 0.4,
      },
    ],
  };

  const pieChartData = {
    labels: ['Current Investment', 'Required Additional Investment'],
    datasets: [{
      data: [futureValue, totalCost * Math.pow(1 + inflation / 100, yearsRemaining) - futureValue],
      backgroundColor: ['#00A86B', '#FF5A36'],
    }],
  };

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <div className="flex items-center mb-6">
        <Calculator className="w-6 h-6 text-[#FFE145] mr-2" />
        <h3 className="text-xl font-semibold text-[#FFE145]">Education Investment Calculator</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Total Cost of Education (Today's Value) ₹
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={totalCost}
                onChange={(e) => setTotalCost(Math.max(0, Number(e.target.value)))}
                className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
                placeholder="Enter total cost"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Current Investment Value ₹
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={currentInvestment}
                onChange={(e) => setCurrentInvestment(Math.max(0, Number(e.target.value)))}
                className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
                placeholder="Enter current investment"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Expected Inflation Rate (%)
            </label>
            <div className="relative">
              <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={inflation}
                onChange={(e) => setInflation(Math.max(0, Number(e.target.value)))}
                className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
                step="0.1"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Years Until Education
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={yearsRemaining}
                onChange={(e) => setYearsRemaining(Math.max(0, Number(e.target.value)))}
                className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">
              Expected Return on Investment (%)
            </label>
            <div className="relative">
              <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Math.max(0, Number(e.target.value)))}
                className="w-full pl-10 pr-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
                step="0.1"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#222222] p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-[#FFE145] mb-4">Results</h4>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400">Required Monthly Investment</p>
                <p className="text-2xl font-bold text-[#00A86B]">
                  ₹{Math.round(monthlyInvestmentNeeded).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Future Value of Current Investment</p>
                <p className="text-2xl font-bold text-[#FF5A36]">
                  ₹{Math.round(futureValue).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#222222] p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-[#FFE145] mb-4">Investment Growth</h4>
            <div className="h-48">
              <Line
                data={lineChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: '#333333',
                      },
                      ticks: {
                        color: '#999999',
                      },
                    },
                    x: {
                      grid: {
                        color: '#333333',
                      },
                      ticks: {
                        color: '#999999',
                      },
                    },
                  },
                  plugins: {
                    legend: {
                      labels: {
                        color: '#999999',
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          <div className="bg-[#222222] p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-[#FFE145] mb-4">Investment Distribution</h4>
            <div className="h-48">
              <Pie
                data={pieChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        color: '#999999',
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
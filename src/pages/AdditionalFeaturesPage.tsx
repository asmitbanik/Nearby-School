import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart2, PieChart, LineChart, Download, Share2, 
  FileSpreadsheet, Printer, Mail, Calculator, 
  RefreshCcw, Settings, Filter, ChevronRight
} from 'lucide-react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';
import { Radar, Bubble, Bar } from 'react-chartjs-2';
import { FilterModal } from '../components/FilterModal';
import { ShareModal } from '../components/ShareModal';
import { CalculatorModal } from '../components/CalculatorModal';
import { ExportSettingsModal } from '../components/ExportSettingsModal';
import { exportToPDF, exportToExcel, exportToCSV } from '../utils/export';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export function AdditionalFeaturesPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('yearly');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['academics', 'sports', 'facilities']);
  const [exportFormat, setExportFormat] = useState<'pdf' | 'excel' | 'csv'>('pdf');
  const [autoExport, setAutoExport] = useState(false);
  const [exportInterval, setExportInterval] = useState<number | null>(null);
  const chartsRef = useRef<HTMLDivElement>(null);

  // Modal states
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCalculatorModalOpen, setIsCalculatorModalOpen] = useState(false);
  const [isExportSettingsModalOpen, setIsExportSettingsModalOpen] = useState(false);

  const metrics = [
    'academics',
    'sports',
    'facilities',
    'faculty',
    'infrastructure',
    'extracurricular'
  ];

  const getChartData = () => {
    const baseData = {
      academics: { yearly: 90, quarterly: 85, monthly: 88 },
      sports: { yearly: 85, quarterly: 82, monthly: 80 },
      facilities: { yearly: 95, quarterly: 90, monthly: 92 },
      faculty: { yearly: 80, quarterly: 85, monthly: 83 },
      infrastructure: { yearly: 88, quarterly: 86, monthly: 85 },
      extracurricular: { yearly: 92, quarterly: 88, monthly: 90 }
    };

    return selectedMetrics.map(metric => baseData[metric as keyof typeof baseData][selectedTimeframe]);
  };

  const radarData = {
    labels: selectedMetrics.map(m => m.charAt(0).toUpperCase() + m.slice(1)),
    datasets: [
      {
        label: 'School Performance',
        data: getChartData(),
        backgroundColor: 'rgba(255, 90, 54, 0.2)',
        borderColor: '#FF5A36',
        borderWidth: 2,
      }
    ],
  };

  const bubbleData = {
    datasets: selectedMetrics.map((metric, index) => ({
      label: metric,
      data: [
        {
          x: Math.random() * 20 + 70,
          y: Math.random() * 20 + 70,
          r: Math.random() * 10 + 10
        }
      ],
      backgroundColor: `rgba(${index * 50}, ${255 - index * 30}, ${100 + index * 20}, 0.6)`,
    })),
  };

  const handleExport = async (format: 'pdf' | 'excel' | 'csv') => {
    setExportFormat(format);
    const data = selectedMetrics.map(metric => ({
      metric,
      value: getChartData()[selectedMetrics.indexOf(metric)],
      timeframe: selectedTimeframe
    }));

    switch (format) {
      case 'pdf':
        if (chartsRef.current) {
          await exportToPDF('charts-container', 'school-analytics');
        }
        break;
      case 'excel':
        exportToExcel(data, 'school-analytics');
        break;
      case 'csv':
        exportToCSV(data, 'school-analytics');
        break;
    }
  };

  const handleFilterApply = (filters: any) => {
    setSelectedTimeframe(filters.timeRange);
    // Apply other filter settings as needed
  };

  const handleExportSettingsSave = (settings: any) => {
    setExportFormat(settings.format);
    setAutoExport(settings.autoExport);
    if (settings.autoExport) {
      const interval = window.setInterval(() => {
        handleExport(settings.format);
      }, settings.exportInterval * 60000); // Convert minutes to milliseconds
      setExportInterval(interval);
    } else if (exportInterval) {
      clearInterval(exportInterval);
      setExportInterval(null);
    }
  };

  useEffect(() => {
    return () => {
      if (exportInterval) {
        clearInterval(exportInterval);
      }
    };
  }, [exportInterval]);

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          color: '#333333',
        },
        grid: {
          color: '#333333',
        },
        pointLabels: {
          color: '#999999',
        },
        ticks: {
          color: '#999999',
          backdropColor: 'transparent',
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
  };

  const bubbleOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          color: '#333333',
        },
        ticks: {
          color: '#999999',
        },
      },
      y: {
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
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-4">Advanced Analytics & Insights</h1>
          <p className="text-xl text-gray-400">
            Comprehensive data visualization and analysis tools to help you make informed decisions
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <QuickActionCard
            icon={<Filter className="h-5 w-5" />}
            title="Filter Data"
            description="Customize your view"
            onClick={() => setIsFilterModalOpen(true)}
          />
          <QuickActionCard
            icon={<Share2 className="h-5 w-5" />}
            title="Share Results"
            description="Export and share insights"
            onClick={() => setIsShareModalOpen(true)}
          />
          <QuickActionCard
            icon={<Calculator className="h-5 w-5" />}
            title="Calculate"
            description="Run custom calculations"
            onClick={() => setIsCalculatorModalOpen(true)}
          />
          <QuickActionCard
            icon={<Settings className="h-5 w-5" />}
            title="Settings"
            description="Configure exports"
            onClick={() => setIsExportSettingsModalOpen(true)}
          />
        </motion.div>

        {/* Charts Grid */}
        <div id="charts-container" ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Performance Comparison */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a1a1a] p-6 rounded-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-[#FFE145] mb-1">Performance Comparison</h3>
                <p className="text-sm text-gray-400">Compare metrics across different categories</p>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setIsFilterModalOpen(true)}
                  className="p-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
                  title="Filter Data"
                >
                  <Filter className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleExport('pdf')}
                  className="p-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
                  title="Export Chart"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="h-[400px] flex items-center justify-center">
              <Radar data={radarData} options={radarOptions} />
            </div>
          </motion.div>

          {/* Performance Distribution */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1a1a1a] p-6 rounded-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-[#FFE145] mb-1">Performance Distribution</h3>
                <p className="text-sm text-gray-400">Visualize performance clusters</p>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setIsShareModalOpen(true)}
                  className="p-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsCalculatorModalOpen(true)}
                  className="p-2 bg-[#333333] rounded-lg hover:bg-[#444444] transition-colors"
                  title="Calculate"
                >
                  <Calculator className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="h-[400px] flex items-center justify-center">
              <Bubble data={bubbleData} options={bubbleOptions} />
            </div>
          </motion.div>
        </div>

        {/* Export Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1a1a1a] p-6 rounded-xl"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-semibold text-[#FFE145] mb-1">Export Options</h3>
              <p className="text-sm text-gray-400">Download and share your analysis</p>
            </div>
            <div className="flex space-x-4">
              <button 
                onClick={() => setIsExportSettingsModalOpen(true)}
                className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444] transition-colors flex items-center"
              >
                <Settings className="w-4 h-4 mr-2" />
                Export Settings
              </button>
              <button 
                onClick={() => handleExport(exportFormat)}
                className="px-4 py-2 bg-[#FF5A36] text-white rounded-lg hover:bg-[#ff4a23] transition-colors flex items-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Export {exportFormat.toUpperCase()}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <ExportOptionCard
              icon={<FileSpreadsheet className="h-5 w-5 text-[#FF5A36]" />}
              title="PDF Export"
              description="High-quality vector graphics"
              onClick={() => handleExport('pdf')}
            />
            <ExportOptionCard
              icon={<Printer className="h-5 w-5 text-[#00A86B]" />}
              title="Excel Export"
              description="Detailed spreadsheet data"
              onClick={() => handleExport('excel')}
            />
            <ExportOptionCard
              icon={<Mail className="h-5 w-5 text-[#FFE145]" />}
              title="CSV Export"
              description="Raw data format"
              onClick={() => handleExport('csv')}
            />
          </div>

          <div className="bg-[#222222] p-4 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatusItem
                label="Selected Metrics"
                value={selectedMetrics.length}
              />
              <StatusItem
                label="Timeframe"
                value={selectedTimeframe}
              />
              <StatusItem
                label="Export Format"
                value={exportFormat.toUpperCase()}
              />
              <StatusItem
                label="Auto-export"
                value={autoExport ? 'Enabled' : 'Disabled'}
                status={autoExport ? 'success' : 'neutral'}
              />
            </div>
          </div>
        </motion.div>

        {/* Modals */}
        <FilterModal
          isOpen={isFilterModalOpen}
          onClose={() => setIsFilterModalOpen(false)}
          onApply={handleFilterApply}
        />
        <ShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          data={{ metrics: selectedMetrics, timeframe: selectedTimeframe }}
        />
        <CalculatorModal
          isOpen={isCalculatorModalOpen}
          onClose={() => setIsCalculatorModalOpen(false)}
        />
        <ExportSettingsModal
          isOpen={isExportSettingsModalOpen}
          onClose={() => setIsExportSettingsModalOpen(false)}
          onSave={handleExportSettingsSave}
        />
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, description, onClick }: { icon: React.ReactNode; title: string; description: string; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-[#1a1a1a] p-4 rounded-xl hover:bg-[#222222] transition-colors text-left w-full"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="p-2 bg-[#333333] rounded-lg mr-3">
            {icon}
          </div>
          <div>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-gray-400">{description}</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-500" />
      </div>
    </motion.button>
  );
}

function ExportOptionCard({ icon, title, description, onClick }: { icon: React.ReactNode; title: string; description: string; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-[#222222] p-4 rounded-lg hover:bg-[#2a2a2a] transition-colors text-left w-full"
    >
      <div className="flex items-center">
        <div className="p-2 bg-[#333333] rounded-lg mr-3">
          {icon}
        </div>
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-gray-400">{description}</p>
        </div>
      </div>
    </motion.button>
  );
}

function StatusItem({ label, value, status = 'neutral' }: { label: string; value: string | number; status?: 'success' | 'warning' | 'error' | 'neutral' }) {
  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'text-[#00A86B]';
      case 'warning':
        return 'text-[#FFE145]';
      case 'error':
        return 'text-[#FF5A36]';
      default:
        return 'text-white';
    }
  };

  return (
    <div>
      <p className="text-sm text-gray-400">{label}</p>
      <p className={`text-lg font-medium ${getStatusColor()}`}>{value}</p>
    </div>
  );
}
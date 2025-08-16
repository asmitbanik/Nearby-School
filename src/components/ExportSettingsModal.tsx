import React, { useState } from 'react';
import { Modal } from './Modal';
import { Settings, Clock, FileText, Download } from 'lucide-react';

interface ExportSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: any) => void;
}

export function ExportSettingsModal({ isOpen, onClose, onSave }: ExportSettingsModalProps) {
  const [settings, setSettings] = useState({
    format: 'pdf',
    quality: 'high',
    includeCharts: true,
    includeMetadata: true,
    autoExport: false,
    exportInterval: 30,
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Export Settings">
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Export Format</h4>
          <div className="grid grid-cols-3 gap-2">
            {['pdf', 'excel', 'csv'].map((format) => (
              <button
                key={format}
                onClick={() => setSettings({ ...settings, format })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  settings.format === format
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                {format.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Quality Settings</h4>
          <div className="grid grid-cols-3 gap-2">
            {['low', 'medium', 'high'].map((quality) => (
              <button
                key={quality}
                onClick={() => setSettings({ ...settings, quality })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  settings.quality === quality
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                {quality.charAt(0).toUpperCase() + quality.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Include Charts</span>
            <button
              onClick={() => setSettings({ ...settings, includeCharts: !settings.includeCharts })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.includeCharts ? 'bg-[#00A86B]' : 'bg-[#333333]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transform transition-transform ${
                  settings.includeCharts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Include Metadata</span>
            <button
              onClick={() => setSettings({ ...settings, includeMetadata: !settings.includeMetadata })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.includeMetadata ? 'bg-[#00A86B]' : 'bg-[#333333]'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transform transition-transform ${
                  settings.includeMetadata ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-2">Auto-Export Settings</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Enable Auto-Export</span>
              <button
                onClick={() => setSettings({ ...settings, autoExport: !settings.autoExport })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.autoExport ? 'bg-[#00A86B]' : 'bg-[#333333]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white transform transition-transform ${
                    settings.autoExport ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {settings.autoExport && (
              <div>
                <label className="block text-sm text-gray-400 mb-2">Export Interval (minutes)</label>
                <input
                  type="number"
                  value={settings.exportInterval}
                  onChange={(e) => setSettings({ ...settings, exportInterval: Number(e.target.value) })}
                  min="1"
                  className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave(settings);
              onClose();
            }}
            className="px-4 py-2 bg-[#FF5A36] text-white rounded-lg hover:bg-[#ff4a23] transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>
    </Modal>
  );
}
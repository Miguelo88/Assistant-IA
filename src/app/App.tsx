import { useState } from 'react';
import { Camera, Upload, Settings, Database, Scan, Users, TrendingUp, UserCheck } from 'lucide-react';
import UploadZone from './components/UploadZone';
import ConfigPanel from './components/ConfigPanel';
import ResultsView from './components/ResultsView';
import DatasetManager from './components/DatasetManager';
import PersonDatabase from './components/PersonDatabase';

export default function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [detectedFaces, setDetectedFaces] = useState<any[]>([]);
  const [config, setConfig] = useState({
    confidence: 0.75,
    model: 'resnet50',
    maxFaces: 10,
    liveness: true,
  });

  const tabs = [
    { id: 'upload', label: 'Reconnaissance', icon: Camera },
    { id: 'persons', label: 'Personnes', icon: UserCheck },
    { id: 'config', label: 'Configuration', icon: Settings },
    { id: 'results', label: 'Résultats', icon: TrendingUp },
    { id: 'dataset', label: 'Datasets', icon: Database },
  ];

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Scan className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">Assistant IA Reconnaissance Faciale</h1>
                <p className="text-sm text-slate-500">Modélisation et analyse avancée</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700">Modèle actif</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 border-b-2 transition-colors
                    ${activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'upload' && (
            <UploadZone onFacesDetected={setDetectedFaces} config={config} />
          )}
          {activeTab === 'persons' && (
            <PersonDatabase />
          )}
          {activeTab === 'config' && (
            <ConfigPanel config={config} onConfigChange={setConfig} />
          )}
          {activeTab === 'results' && (
            <ResultsView faces={detectedFaces} />
          )}
          {activeTab === 'dataset' && (
            <DatasetManager />
          )}
        </div>
      </main>
    </div>
  );
}
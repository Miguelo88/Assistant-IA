import { Settings, Cpu, Zap, Shield, Sliders } from 'lucide-react';

interface ConfigPanelProps {
  config: {
    confidence: number;
    model: string;
    maxFaces: number;
    liveness: boolean;
  };
  onConfigChange: (config: any) => void;
}

export default function ConfigPanel({ config, onConfigChange }: ConfigPanelProps) {
  const updateConfig = (key: string, value: any) => {
    onConfigChange({ ...config, [key]: value });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Model Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Cpu className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Modèle IA</h2>
            <p className="text-sm text-slate-500">Configuration du modèle de reconnaissance</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Architecture du modèle
            </label>
            <select
              value={config.model}
              onChange={(e) => updateConfig('model', e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="resnet50">ResNet-50 (Équilibré)</option>
              <option value="mobilenet">MobileNet (Rapide)</option>
              <option value="efficientnet">EfficientNet (Précis)</option>
              <option value="facenet">FaceNet (Embeddings)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Seuil de confiance: {(config.confidence * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={config.confidence}
              onChange={(e) => updateConfig('confidence', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Permissif</span>
              <span>Strict</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Nombre maximum de visages
            </label>
            <input
              type="number"
              min="1"
              max="50"
              value={config.maxFaces}
              onChange={(e) => updateConfig('maxFaces', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Performance Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Performance</h2>
            <p className="text-sm text-slate-500">Optimisation et vitesse</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-slate-600" />
              <div>
                <p className="font-medium text-slate-900">Détection de vivacité</p>
                <p className="text-sm text-slate-500">Anti-spoofing</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config.liveness}
                onChange={(e) => updateConfig('liveness', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-700">GPU Acceleration</span>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Actif</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
            <p className="text-xs text-slate-500 mt-2">Utilisation GPU: 78%</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Cache des modèles</span>
              <span className="text-sm text-slate-600">2.4 GB / 5 GB</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '48%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Settings */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Sliders className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Paramètres avancés</h2>
            <p className="text-sm text-slate-500">Configuration détaillée de l'analyse</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-slate-200 rounded-lg">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Taille de batch
            </label>
            <input
              type="number"
              defaultValue={32}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="p-4 border border-slate-200 rounded-lg">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Résolution d'entrée
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              <option>160x160</option>
              <option>224x224</option>
              <option>512x512</option>
            </select>
          </div>

          <div className="p-4 border border-slate-200 rounded-lg">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Format de sortie
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              <option>JSON</option>
              <option>XML</option>
              <option>CSV</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Sauvegarder la configuration
          </button>
          <button className="px-6 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-colors">
            Réinitialiser
          </button>
        </div>
      </div>
    </div>
  );
}

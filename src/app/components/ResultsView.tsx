import { User, Brain, Activity, TrendingUp, Download } from 'lucide-react';

interface ResultsViewProps {
  faces: any[];
}

export default function ResultsView({ faces }: ResultsViewProps) {
  if (faces.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12">
        <div className="text-center">
          <Activity className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucun résultat disponible</h3>
          <p className="text-slate-500">Téléchargez une image pour commencer l'analyse</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <User className="w-8 h-8 text-blue-600" />
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{faces.length}</p>
          <p className="text-sm text-slate-500">Visages détectés</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <Brain className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {(faces.reduce((acc, f) => acc + f.confidence, 0) / faces.length * 100).toFixed(1)}%
          </p>
          <p className="text-sm text-slate-500">Confiance moyenne</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">0.24s</p>
          <p className="text-sm text-slate-500">Temps d'analyse</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <User className="w-8 h-8 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">128</p>
          <p className="text-sm text-slate-500">Dimensions embedding</p>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Résultats détaillés</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            Exporter JSON
          </button>
        </div>

        <div className="divide-y divide-slate-200">
          {faces.map((face) => (
            <div key={face.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {face.id}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Visage #{face.id}</h3>
                    <p className="text-sm text-slate-500">
                      Position: ({face.position.x}, {face.position.y})
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">{(face.confidence * 100).toFixed(1)}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Âge estimé</p>
                  <p className="font-semibold text-slate-900">{face.attributes.age}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Genre</p>
                  <p className="font-semibold text-slate-900">{face.attributes.gender}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Émotion</p>
                  <p className="font-semibold text-slate-900">{face.attributes.emotion}</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Dimensions</p>
                  <p className="font-semibold text-slate-900">
                    {face.position.width} × {face.position.height}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <details className="group">
                  <summary className="cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    Voir les embeddings ({face.embeddings.length} dimensions)
                    <span className="transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <div className="mt-3 p-4 bg-slate-50 rounded-lg max-h-32 overflow-auto">
                    <code className="text-xs text-slate-600">
                      [{face.embeddings.slice(0, 20).map((v: number) => v.toFixed(4)).join(', ')}...]
                    </code>
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

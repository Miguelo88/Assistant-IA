import { useState, useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, X, Check, UserCheck, UserX } from 'lucide-react';
import { findMatchingPerson, Person } from '../utils/faceDatabase';

interface UploadZoneProps {
  onFacesDetected: (faces: any[]) => void;
  config: any;
}

interface RecognitionResult {
  faceId: number;
  matched: boolean;
  person?: Person;
  similarity?: number;
}

export default function UploadZone({ onFacesDetected, config }: UploadZoneProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [recognitionResults, setRecognitionResults] = useState<RecognitionResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        setAnalysisComplete(false);
        simulateAnalysis(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = (imageUrl: string) => {
    setIsAnalyzing(true);
    setRecognitionResults([]);

    setTimeout(() => {
      // Generate mock faces with embeddings
      const mockFaces = [
        {
          id: 1,
          confidence: 0.95,
          position: { x: 120, y: 80, width: 200, height: 240 },
          attributes: {
            age: '25-30',
            gender: 'Féminin',
            emotion: 'Neutre',
          },
          embeddings: generateMockEmbeddings(101), // Will match Marie Dupont
        },
      ];

      // Perform face recognition for each detected face
      const results: RecognitionResult[] = mockFaces.map(face => {
        const match = findMatchingPerson(face.embeddings, config.confidence);

        if (match) {
          return {
            faceId: face.id,
            matched: true,
            person: match.person,
            similarity: match.similarity,
          };
        } else {
          return {
            faceId: face.id,
            matched: false,
          };
        }
      });

      setRecognitionResults(results);
      onFacesDetected(mockFaces);
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 2500);
  };

  // Generate embeddings that match our mock database
  const generateMockEmbeddings = (seed: number): number[] => {
    const embeddings: number[] = [];
    for (let i = 0; i < 128; i++) {
      const value = Math.sin(seed * i * 0.1) * 0.5 + Math.cos(seed * i * 0.05) * 0.3;
      embeddings.push(value);
    }
    return embeddings;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        setAnalysisComplete(false);
        simulateAnalysis(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Upload Section */}
      <div className="space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Charger une image</h2>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-slate-700">Glissez une image ici</p>
                <p className="text-sm text-slate-500">ou cliquez pour sélectionner</p>
              </div>
              <p className="text-xs text-slate-400">PNG, JPG, WEBP jusqu'à 10MB</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-4 flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
              <Camera className="w-4 h-4" />
              <span className="text-sm font-medium">Capturer</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
              <ImageIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Exemples</span>
            </button>
          </div>
        </div>

        {/* Analysis Status */}
        {(isAnalyzing || analysisComplete) && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Statut de l'analyse</h3>
            <div className="space-y-3">
              {[
                { label: 'Détection des visages', complete: analysisComplete },
                { label: 'Extraction des caractéristiques', complete: analysisComplete },
                { label: 'Analyse des attributs', complete: analysisComplete },
                { label: 'Génération des embeddings', complete: analysisComplete },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  {step.complete ? (
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  )}
                  <span className={`text-sm ${step.complete ? 'text-slate-700' : 'text-slate-500'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Preview Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Aperçu</h2>
          {uploadedImage && (
            <button
              onClick={() => {
                setUploadedImage(null);
                setAnalysisComplete(false);
                setRecognitionResults([]);
                onFacesDetected([]);
              }}
              className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Effacer
            </button>
          )}
        </div>

        {uploadedImage ? (
          <div className="relative rounded-lg overflow-hidden bg-slate-100">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-auto max-h-[500px] object-contain"
            />
            {analysisComplete && recognitionResults.length > 0 && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <Check className="w-4 h-4" />
                {recognitionResults.length} visage{recognitionResults.length > 1 ? 's' : ''} détecté{recognitionResults.length > 1 ? 's' : ''}
              </div>
            )}
          </div>
        ) : (
          <div className="h-[400px] bg-slate-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <ImageIcon className="w-16 h-16 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-400">Aucune image chargée</p>
            </div>
          </div>
        )}

        {/* Recognition Results */}
        {analysisComplete && recognitionResults.length > 0 && (
          <div className="mt-4 space-y-3">
            <h3 className="text-sm font-semibold text-slate-700">Résultats de reconnaissance</h3>
            {recognitionResults.map((result) => (
              <div
                key={result.faceId}
                className={`p-4 rounded-lg border-2 ${
                  result.matched
                    ? 'bg-green-50 border-green-300'
                    : 'bg-amber-50 border-amber-300'
                }`}
              >
                {result.matched && result.person ? (
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <UserCheck className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <p className="font-semibold text-green-900">{result.person.name}</p>
                          <p className="text-sm text-green-700">{result.person.email}</p>
                        </div>
                        <span className="px-2 py-1 bg-green-200 text-green-800 rounded text-xs font-medium">
                          {((result.similarity || 0) * 100).toFixed(1)}% match
                        </span>
                      </div>
                      <div className="flex gap-4 mt-2 text-xs text-green-700">
                        <span>🏢 {result.person.department}</span>
                        <span>📅 Enregistré: {result.person.registeredDate}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <UserX className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-amber-900">Personne inconnue</p>
                      <p className="text-sm text-amber-700">Aucune correspondance dans la base de données</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Search, AlertTriangle } from 'lucide-react';
import { drugs, sideEffects } from '../data/mockData';

export default function SideEffectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDrugId, setSelectedDrugId] = useState<string | null>(null);

  const filteredDrugs = drugs.filter((drug) =>
    drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drug.genericName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedDrug = drugs.find((d) => d.id === selectedDrugId);
  const drugSideEffects = sideEffects.filter((se) => se.drugId === selectedDrugId);

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'common':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'uncommon':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rare':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'serious':
        return 'text-red-600';
      case 'moderate':
        return 'text-yellow-600';
      case 'mild':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Side Effects Checker</h1>
          <p className="text-xl text-blue-100">
            Learn about potential side effects of medications
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Select Medication</h2>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search medications..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredDrugs.map((drug) => (
                  <button
                    key={drug.id}
                    onClick={() => setSelectedDrugId(drug.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedDrugId === drug.id
                        ? 'bg-blue-900 text-white'
                        : 'bg-gray-50 text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-medium">{drug.name}</div>
                    <div className="text-sm opacity-80">{drug.genericName}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedDrug ? (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {selectedDrug.name}
                  </h2>
                  <p className="text-lg text-gray-600">{selectedDrug.genericName}</p>
                  <span className="inline-block bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-sm mt-2">
                    {selectedDrug.drugClass}
                  </span>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Reported Side Effects
                  </h3>

                  {drugSideEffects.length > 0 ? (
                    <div className="space-y-4">
                      {drugSideEffects.map((effect) => (
                        <div
                          key={effect.id}
                          className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="h-5 w-5 text-gray-600" />
                              <h4 className="font-bold text-lg text-gray-900">
                                {effect.effectName}
                              </h4>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold border ${getFrequencyColor(
                                effect.frequency
                              )}`}
                            >
                              {effect.frequency.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-gray-700 mb-2">{effect.description}</p>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-600">Severity:</span>
                            <span className={`font-semibold ${getSeverityColor(effect.severity)}`}>
                              {effect.severity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      No side effects data available for this medication
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r">
                  <h4 className="font-bold text-blue-900 mb-2">Important Information</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>Not all side effects are listed here</li>
                    <li>Contact your doctor if you experience severe side effects</li>
                    <li>Report side effects to FDA MedWatch at 1-800-332-1088</li>
                    <li>Individual reactions may vary</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <AlertTriangle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-600 mb-2">
                  Select a Medication
                </h3>
                <p className="text-gray-500">
                  Choose a medication from the list to view its side effects
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

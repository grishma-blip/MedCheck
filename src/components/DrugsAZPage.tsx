import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { drugs } from '../data/mockData';
import { Drug } from '../types';

export default function DrugsAZPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredDrugs = drugs.filter((drug) => {
    const matchesSearch =
      drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drug.genericName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLetter = !selectedLetter || drug.name.startsWith(selectedLetter);
    return matchesSearch && matchesLetter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Drugs A-Z Directory</h1>
          <p className="text-xl text-blue-100">
            Browse comprehensive information about medications
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medications..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setSelectedLetter(null)}
              className={`px-3 py-1 rounded ${
                selectedLetter === null
                  ? 'bg-blue-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`px-3 py-1 rounded ${
                  selectedLetter === letter
                    ? 'bg-blue-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDrugs.map((drug) => (
              <div
                key={drug.id}
                onClick={() => setSelectedDrug(drug)}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md cursor-pointer transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{drug.name}</h3>
                    <p className="text-sm text-gray-600">{drug.genericName}</p>
                    <p className="text-xs text-blue-900 mt-1">{drug.drugClass}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>

          {filteredDrugs.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No medications found matching your search
            </div>
          )}
        </div>
      </div>

      {selectedDrug && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{selectedDrug.name}</h2>
                <p className="text-lg text-gray-600 mt-1">{selectedDrug.genericName}</p>
                <span className="inline-block bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-sm mt-2">
                  {selectedDrug.drugClass}
                </span>
              </div>
              <button
                onClick={() => setSelectedDrug(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="text-2xl">×</span>
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Brand Names</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedDrug.brandNames.map((brand) => (
                    <span
                      key={brand}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700">{selectedDrug.description}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Dosage Information</h3>
                <p className="text-gray-700">{selectedDrug.dosageInfo}</p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-900 p-4 rounded-r">
                <p className="text-sm text-blue-900">
                  Always follow your healthcare provider's instructions for dosage and administration.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

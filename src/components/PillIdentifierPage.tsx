import { Search, Pill } from 'lucide-react';
import { useState } from 'react';
import { pillIdentifiers } from '../data/mockData';

export default function PillIdentifierPage() {
  const [imprint, setImprint] = useState('');
  const [color, setColor] = useState('');
  const [shape, setShape] = useState('');
  const [searchResults, setSearchResults] = useState(pillIdentifiers);
  const [hasSearched, setHasSearched] = useState(false);

  const colors = ['White', 'Pink', 'Orange', 'Blue', 'Yellow', 'Green', 'Brown', 'Red', 'Purple', 'Gray'];
  const shapes = ['Round', 'Oval', 'Elliptical', 'Capsule', 'Square', 'Triangle', 'Diamond'];

  const handleSearch = () => {
    const results = pillIdentifiers.filter((pill) => {
      const matchesImprint = !imprint || pill.imprint.toLowerCase().includes(imprint.toLowerCase());
      const matchesColor = !color || pill.color.toLowerCase() === color.toLowerCase();
      const matchesShape = !shape || pill.shape.toLowerCase() === shape.toLowerCase();
      return matchesImprint && matchesColor && matchesShape;
    });
    setSearchResults(results);
    setHasSearched(true);
  };

  const handleReset = () => {
    setImprint('');
    setColor('');
    setShape('');
    setSearchResults(pillIdentifiers);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Pill className="h-12 w-12" />
            <h1 className="text-4xl font-bold">Pill Identifier</h1>
          </div>
          <p className="text-xl text-blue-100">
            Identify pills by imprint, color, and shape
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Search Criteria</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imprint Code
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={imprint}
                  onChange={(e) => setImprint(e.target.value)}
                  placeholder="Enter text/numbers on pill"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Letters or numbers printed on the pill
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select color</option>
                {colors.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shape</label>
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select shape</option>
                {shapes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSearch}
              className="flex-1 bg-blue-900 text-white py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors"
            >
              Search Pills
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {hasSearched && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Search Results ({searchResults.length})
            </h2>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((pill) => (
                  <div
                    key={pill.id}
                    className="border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-center bg-gray-100 rounded-lg h-32 mb-4">
                      <Pill className="h-16 w-16 text-gray-400" />
                    </div>

                    <h3 className="font-bold text-lg text-gray-900 mb-3">{pill.drugName}</h3>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Imprint:</span>
                        <span className="font-medium text-gray-900">{pill.imprint}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Color:</span>
                        <span className="font-medium text-gray-900">{pill.color}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Shape:</span>
                        <span className="font-medium text-gray-900">{pill.shape}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Size:</span>
                        <span className="font-medium text-gray-900">{pill.sizeMm}mm</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Pill className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-600 mb-2">No Pills Found</h3>
                <p className="text-gray-500">
                  Try adjusting your search criteria or resetting the filters
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
          <h3 className="font-bold text-yellow-900 mb-2">Important Safety Information</h3>
          <ul className="text-yellow-800 space-y-1 text-sm">
            <li>This tool is for identification purposes only</li>
            <li>Never take medication without knowing what it is</li>
            <li>
              If you find an unidentified pill, contact your pharmacist or call Poison Control
            </li>
            <li>Keep all medications in their original containers when possible</li>
            <li>Dispose of expired or unknown medications properly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

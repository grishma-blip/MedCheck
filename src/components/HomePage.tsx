import { Search, AlertCircle, Pill, Shield, BookOpen, AlertTriangle, X, Sparkles, Heart, Zap } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

import { useDebounce } from '../hooks';
import { drugs, interactions } from '../data/mockData';
import { Drug, DrugInteraction } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDrugs, setSelectedDrugs] = useState<string[]>([]);
  const [filteredDrugs, setFilteredDrugs] = useState<Drug[]>([]);
  const [foundInteractions, setFoundInteractions] = useState<DrugInteraction[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Memoize the interactions map for efficient lookups.
  const interactionsMap = useMemo(() => {
    const map = new Map<string, DrugInteraction>();
    for (const interaction of interactions) {
      const key1 = `${interaction.drug1.toLowerCase()}|${interaction.drug2.toLowerCase()}`;
      const key2 = `${interaction.drug2.toLowerCase()}|${interaction.drug1.toLowerCase()}`;
      map.set(key1, interaction);
      map.set(key2, interaction);
    }
    return map;
  }, []);

  // Effect to perform a simple JavaScript-based search
  useEffect(() => {
    if (debouncedSearchTerm) {
      const lowercasedTerm = debouncedSearchTerm.toLowerCase();
      const results = drugs.filter(
        (drug) =>
          drug.name.toLowerCase().startsWith(lowercasedTerm) ||
          (drug.genericName && drug.genericName.toLowerCase().startsWith(lowercasedTerm))
      );
      setFilteredDrugs(results);
    } else {
      setFilteredDrugs([]);
    }
  }, [debouncedSearchTerm]);

  const handleDrugSelect = (drugName: string) => {
    if (!selectedDrugs.includes(drugName)) {
      setSelectedDrugs([...selectedDrugs, drugName]);
      setSearchTerm('');
      setFilteredDrugs([]);
    }
  };

  const removeDrug = (drugName: string) => {
    setSelectedDrugs(selectedDrugs.filter((d) => d !== drugName));
    setShowResults(false);
  };

  const checkInteractions = async () => {
    if (selectedDrugs.length < 2) return;

    setIsChecking(true);

    const user = auth.currentUser;
    if (user) {
      try {
        await addDoc(collection(db, 'search_history'), {
          uid: user.uid,
          drugs: selectedDrugs,
          timestamp: serverTimestamp(),
        });
      } catch (error) {
        console.error("Error adding document to search history: ", error);
      }
    }

    // Simulate network delay for a better user experience
    setTimeout(() => {
      const found = new Set<DrugInteraction>();
      for (let i = 0; i < selectedDrugs.length; i++) {
        for (let j = i + 1; j < selectedDrugs.length; j++) {
          // Ensure the key is fully case-insensitive by lowercasing each part
          const key = `${selectedDrugs[i].toLowerCase()}|${selectedDrugs[j].toLowerCase()}`;
          if (interactionsMap.has(key)) {
            found.add(interactionsMap.get(key)!);
          }
        }
      }
      setFoundInteractions(Array.from(found));
      setShowResults(true);
      setIsChecking(false);
    }, 1200);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'major':
        return 'bg-gradient-to-br from-red-50 to-red-100 border-red-300 text-red-900';
      case 'moderate':
        return 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-300 text-yellow-900';
      case 'minor':
        return 'bg-gradient-to-br from-green-50 to-green-100 border-green-300 text-green-900';
      default:
        return 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-300 text-gray-900';
    }
  };

  const quickActions = [
    { icon: AlertTriangle, title: 'Side Effects', description: 'Check side effects', gradient: 'from-orange-500 to-red-500', page: 'side-effects' },
    { icon: Pill, title: 'Pill ID', description: 'Identify pills', gradient: 'from-purple-500 to-pink-500', page: 'pill-identifier' },
    { icon: BookOpen, title: 'Drugs A-Z', description: 'Browse database', gradient: 'from-blue-500 to-cyan-500', page: 'drugs-az' },
  ];

  // --- Render --- //
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 text-white py-24">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white/10 rounded-full filter blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-300/20 rounded-full filter blur-3xl animate-float-delayed" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold mb-6 animate-scale-in">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Analysis</span>
          </div>
          <h1 className="text-6xl font-bold mb-6 animate-slide-up">Check Drug Interactions</h1>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto animate-fade-in">Stay safe with instant medication interaction analysis</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 animate-scale-in">
          {/* Search Input Section */}
          <div className="mb-6">
            <label className="block text-lg font-bold text-gray-900 mb-3">Add your medications</label>
            <div className="relative group">
              <Search className="absolute left-4 top-4 h-6 w-6 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Type medication name..."
                className="w-full pl-14 pr-4 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
              />
            </div>

            {searchTerm && (
              <div className="mt-3 bg-white border-2 border-gray-200 rounded-2xl shadow-xl max-h-80 overflow-y-auto animate-slide-up">
                {filteredDrugs.length > 0 ? (
                  filteredDrugs.map((drug) => (
                    <div
                      key={drug.id}
                      onClick={() => handleDrugSelect(drug.name)}
                      className="px-6 py-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-all group"
                    >
                      <div className="font-bold text-gray-900 group-hover:text-blue-900">
                        {drug.name}
                      </div>
                      <div className="text-sm text-gray-600">{drug.genericName}</div>
                      <div className="text-xs text-blue-600 mt-1">{drug.drugClass}</div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-4 text-gray-500 text-center">
                    No medications found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Selected Drugs Section */}
          {selectedDrugs.length > 0 && (
            <div className="mb-6 animate-slide-up">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Selected medications ({selectedDrugs.length})
              </label>
              <div className="flex flex-wrap gap-3">
                {selectedDrugs.map((drugName, index) => (
                  <div
                    key={drugName}
                    className="group bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-5 py-3 rounded-full flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Pill className="w-4 h-4" />
                    <span className="font-semibold">{drugName}</span>
                    <button
                      onClick={() => removeDrug(drugName)}
                      className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={checkInteractions}
            disabled={selectedDrugs.length < 2 || isChecking}
            className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3"
          >
            {isChecking ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing interactions...</span>
              </>
            ) : (
              <>
                <Zap className="w-6 h-6" />
                <span>Check for Interactions</span>
              </>
            )}
          </button>

          {/* Results Section */}
          {showResults && (
            <div className="mt-8 animate-slide-up">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <Shield className="w-8 h-8 text-blue-600" />
                Analysis Results
              </h3>
              {foundInteractions.length > 0 ? (
                <div className="space-y-4">
                  {foundInteractions.map((interaction, index) => (
                    <div
                      key={interaction.id}
                      className={`border-2 rounded-2xl p-6 ${getSeverityColor(interaction.severity)} animate-scale-in hover-lift`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/50 flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-xl mb-2">
                            {interaction.drug1} + {interaction.drug2}
                          </div>
                          <div className="inline-block px-3 py-1 rounded-full bg-white/50 text-sm font-bold mb-3 uppercase">
                            {interaction.severity} Severity
                          </div>
                          <p className="text-base mb-4">{interaction.description}</p>
                          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4">
                            <div className="flex items-center gap-2 font-bold text-sm mb-2">
                              <Heart className="w-4 h-4" />
                              <span>Recommendation</span>
                            </div>
                            <div className="text-sm">{interaction.recommendation}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-300 rounded-2xl p-8 text-center animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4 animate-bounce-subtle">
                    <Shield className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-green-900 font-bold text-xl mb-2">No interactions detected</p>
                  <p className="text-green-800">Great news! No known interactions between your selected medications.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Actions Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {quickActions.map((action, index) => (
            <div
              key={index}
              onClick={() => onNavigate(action.page)}
              className="group bg-white rounded-2xl p-8 hover-lift shadow-lg cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <action.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{action.title}</h3>
              <p className="text-gray-600">{action.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-cyan-700 rounded-2xl p-8 text-white mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" />
          <div className="relative flex items-start gap-4">
            <AlertCircle className="h-8 w-8 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold mb-2">Medical Disclaimer</h3>
              <p className="text-blue-100">
                This tool provides educational information only. Always consult your healthcare
                provider before starting, stopping, or changing any medication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

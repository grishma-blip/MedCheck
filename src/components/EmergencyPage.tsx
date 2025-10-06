import { useState } from 'react';
import {
  Phone, AlertCircle, Heart, Wind, Shield, Brain, Droplets, Pill, LifeBuoy, Search
} from 'lucide-react';
import { emergencyResources } from '../data/mockData';

export default function EmergencyPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = emergencyResources.filter(resource =>
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => a.priority - b.priority);

  const medicalSymptoms = [
    { text: 'Chest pain or pressure', icon: Heart },
    { text: 'Difficulty breathing', icon: Wind },
    { text: 'Severe allergic reaction', icon: Shield },
    { text: 'Unconsciousness', icon: Brain },
    { text: 'Severe bleeding', icon: Droplets },
    { text: 'Sudden severe headache', icon: Brain },
  ];

  const medicationEmergencies = [
    { text: 'Suspected overdose', icon: Pill },
    { text: 'Severe adverse drug reaction', icon: AlertCircle },
    { text: 'Accidental poisoning', icon: Pill },
    { text: 'Child took adult medication', icon: AlertCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Emergency Resources</h1>
          <p className="text-xl text-red-100">
            Quick access to critical medical information and contacts.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Emergency Hotlines</h2>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search hotlines..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                {filteredResources.map((resource) => (
                  <div key={resource.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h3 className="font-bold text-gray-900">{resource.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                    <a href={`tel:${resource.phoneNumber.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 font-semibold text-red-600">
                      <Phone className="h-4 w-4" />
                      <span>{resource.phoneNumber}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-red-700 mb-2 text-center">In a Life-Threatening Emergency</h2>
              <div className="text-center">
                <a href="tel:112" className="inline-flex items-center gap-3 text-4xl font-bold text-red-600 bg-red-50 px-6 py-3 rounded-lg transform hover:scale-105 transition-transform">
                  <Phone className="h-9 w-9" />
                  <span>Call 112</span>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">When to Seek Emergency Care</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-4 text-center">General Medical Symptoms</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {medicalSymptoms.map((symptom, i) => (
                      <div key={i} className="bg-red-50 text-red-900 p-4 rounded-lg text-center hover:bg-red-100 transition">
                        <symptom.icon className="h-8 w-8 mx-auto mb-2" />
                        <span className="font-semibold text-sm">{symptom.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-4 text-center">Medication-Related Issues</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {medicationEmergencies.map((symptom, i) => (
                      <div key={i} className="bg-yellow-50 text-yellow-900 p-4 rounded-lg text-center hover:bg-yellow-100 transition">
                        <symptom.icon className="h-8 w-8 mx-auto mb-2" />
                        <span className="font-semibold text-sm">{symptom.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-blue-900 text-white rounded-lg p-6 flex items-start gap-4">
              <LifeBuoy className="h-8 w-8 flex-shrink-0 text-blue-300" />
              <div>
                <h3 className="font-bold text-xl mb-2">Safety Reminders</h3>
                <ul className="space-y-1 text-blue-100 list-disc list-inside">
                  <li>Keep emergency numbers saved in your phone.</li>
                  <li>Maintain an updated list of all your medications.</li>
                  <li>Inform family members about your allergies and conditions.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

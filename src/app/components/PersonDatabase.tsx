import { useState } from 'react';
import { UserPlus, Search, Edit, Trash2, Users, Calendar, Mail, Briefcase } from 'lucide-react';
import { mockDatabase, Person } from '../utils/faceDatabase';

export default function PersonDatabase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [persons] = useState<Person[]>(mockDatabase);

  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.department?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-1">Base de données des personnes</h2>
            <p className="text-sm text-slate-500">Gérez les personnes enregistrées pour la reconnaissance faciale</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            <UserPlus className="w-4 h-4" />
            Ajouter une personne
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par nom, email ou département..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
          <Users className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">{persons.length}</p>
          <p className="text-blue-100">Personnes enregistrées</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
          <Briefcase className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">4</p>
          <p className="text-green-100">Départements</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
          <Calendar className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">2</p>
          <p className="text-purple-100">Nouveaux ce mois</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-sm p-6 text-white">
          <Users className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">156</p>
          <p className="text-orange-100">Reconnaissances réussies</p>
        </div>
      </div>

      {/* Persons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPersons.map((person) => (
          <div
            key={person.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-32 bg-gradient-to-br from-blue-500 to-purple-600 relative">
              <div className="absolute -bottom-12 left-6">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-16 px-6 pb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-1">{person.name}</h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{person.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span>{person.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Enregistré: {person.registeredDate}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-sm font-medium transition-colors">
                  <Edit className="w-4 h-4" />
                  Modifier
                </button>
                <button className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">ID: #{person.id}</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                    Actif
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPersons.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Aucune personne trouvée</h3>
          <p className="text-slate-500">Essayez de modifier votre recherche</p>
        </div>
      )}
    </div>
  );
}

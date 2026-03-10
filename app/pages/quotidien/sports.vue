<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'

interface Sport {
  id: number;
  name: string;
  category: string;
  recommendation: string;
  description: string;
}

const { data: sports } = await useFetch<Sport[]>('/api/sports')

const searchQuery = ref('')
const selectedRecommendation = ref('')
const selectedCategory = ref('')

const categories = computed(() => {
  if (!sports.value) return []
  const cats = sports.value.map(s => s.category)
  return [...new Set(cats)].sort()
})

const filteredSports = computed(() => {
  if (!sports.value) return []
  return sports.value.filter((sport) => {
    const matchSearch = sport.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchRecommendation = selectedRecommendation.value === '' || sport.recommendation === selectedRecommendation.value
    const matchCategory = selectedCategory.value === '' || sport.category === selectedCategory.value
    return matchSearch && matchRecommendation && matchCategory
  })
})

const getBadgeClass = (recommendation: string) => {
  switch (recommendation) {
    case 'Vert':
      return 'bg-green-100 text-green-800'
    case 'Orange':
      return 'bg-orange-100 text-orange-800'
    case 'Rouge':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-slate-100 text-slate-800'
  }
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-6 py-12">
    <div class="mb-10 text-center max-w-3xl mx-auto">
      <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 font-headings tracking-tight">
        Annuaire des sports
      </h1>
      <p class="text-lg text-slate-600">
        Pratiquer une activité physique régulière est recommandé pour les patients atteints d'hémophilie. Découvrez les sports les plus adaptés et ceux à éviter, ainsi que nos conseils pratiques.
      </p>
    </div>

    <!-- Interface de filtrage -->
    <div class="bg-slate-50 p-6 rounded-3xl mb-8 flex flex-col md:flex-row gap-4 items-center border border-slate-200 shadow-sm">
      <div class="relative w-full md:w-1/3">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Rechercher par nom..." 
          class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
        />
      </div>
      <select 
        v-model="selectedRecommendation" 
        class="w-full md:w-1/3 px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">Toutes recommandations</option>
        <option value="Vert">Vert</option>
        <option value="Orange">Orange</option>
        <option value="Rouge">Rouge</option>
      </select>
      <select 
        v-model="selectedCategory" 
        class="w-full md:w-1/3 px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">Toutes catégories</option>
        <option v-for="category in categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </div>

    <div v-if="sports && sports.length">
      <div v-if="filteredSports.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="sport in filteredSports" 
          :key="sport.id" 
          class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col"
        >
          <div class="flex items-start justify-between mb-4 gap-4">
            <div>
              <h2 class="text-xl font-bold text-slate-900">{{ sport.name }}</h2>
              <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider block mt-1">
                {{ sport.category }}
              </span>
            </div>
            <span :class="['px-3 py-1.5 text-xs font-bold rounded-full whitespace-nowrap', getBadgeClass(sport.recommendation)]">
              {{ sport.recommendation }}
            </span>
          </div>
          <p class="text-slate-600 text-sm leading-relaxed flex-grow">
            {{ sport.description }}
          </p>
        </div>
      </div>
      <div v-else class="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200 border-dashed">
        <p class="text-lg text-slate-500">Aucun sport ne correspond à vos critères.</p>
        <button @click="searchQuery = ''; selectedRecommendation = ''; selectedCategory = ''" class="mt-4 text-blue-600 font-semibold hover:underline">
          Réinitialiser les filtres
        </button>
      </div>
    </div>
    <div v-else class="text-center py-16">
      <p class="text-lg text-slate-500">Chargement des recommandations sportives...</p>
    </div>
  </div>
</template>

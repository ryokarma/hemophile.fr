<script setup lang="ts">
interface Sport {
  id: number;
  name: string;
  category: string;
  recommendation: string;
  description: string;
}

const { data: sports } = await useFetch<Sport[]>('/api/sports')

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

    <div v-if="sports && sports.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      <div 
        v-for="sport in sports" 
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
    <div v-else class="text-center py-16">
      <p class="text-lg text-slate-500">Chargement des recommandations sportives...</p>
    </div>
  </div>
</template>

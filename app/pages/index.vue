<script setup lang="ts">
import HeroBanner from '~/components/HeroBanner.vue'

useSeoMeta({
  title: 'Accueil',
  description: "Portail d'information de référence sur l'hémophilie et les troubles de la coagulation pour les patients, proches et professionnels de santé."
})

interface News {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
}

const { data: newsItems } = await useFetch<News[]>('/api/news')

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Recherche':
      return 'bg-purple-100 text-purple-800'
    case 'Témoignage':
      return 'bg-sky-100 text-sky-800'
    case 'Vie associative':
      return 'bg-amber-100 text-amber-800'
    case 'Santé':
      return 'bg-emerald-100 text-emerald-800'
    default:
      return 'bg-blue-100 text-blue-800'
  }
}
</script>

<template>
  <div>
    <HeroBanner />
    <section class="py-16 px-4 bg-white">
      <div class="container mx-auto max-w-6xl">
        <h2 class="text-3xl font-bold text-blue-900 mb-8 border-b-2 border-blue-100 w-fit pb-2">Dernières actualités</h2>
        
        <div v-if="newsItems && newsItems.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article 
            v-for="item in newsItems.slice(0, 3)" 
            :key="item.id"
            class="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col group"
          >
            <div class="flex items-center gap-3 mb-4">
              <span :class="['px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm', getCategoryColor(item.category)]">
                {{ item.category }}
              </span>
              <span class="text-xs text-slate-500 font-medium">{{ item.date }}</span>
            </div>
            
            <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
              {{ item.title }}
            </h3>
            
            <p class="text-sm text-slate-600 line-clamp-2 mb-4 flex-grow">
              {{ item.excerpt }}
            </p>
            
            <NuxtLink to="/ressources" class="text-sm font-semibold text-blue-600 hover:text-blue-800 mt-auto flex items-center gap-1 group/link">
              Lire l'article
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </NuxtLink>
          </article>
        </div>
        <div v-else class="text-center py-10">
          <p class="text-sm text-slate-500">Chargement des actualités...</p>
        </div>
        
        <div class="mt-10 text-center">
          <NuxtLink to="/ressources" class="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-full border border-blue-200 hover:bg-blue-50 transition-colors">
            Voir toutes les actualités
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

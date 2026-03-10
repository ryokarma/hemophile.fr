<script setup lang="ts">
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
  <div class="max-w-6xl mx-auto px-6 py-12">
    <div class="mb-12">
      <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 font-headings tracking-tight">
        Actualités & Blog
      </h1>
      <p class="text-lg text-slate-600 max-w-2xl">
        Restez informé des dernières avancées médicales, lisez des témoignages inspirants et découvrez nos conseils pour le quotidien.
      </p>
    </div>

    <div v-if="newsItems && newsItems.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <article 
        v-for="item in newsItems" 
        :key="item.id" 
        class="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 flex flex-col h-full"
      >
        <div class="flex items-center justify-between mb-6">
          <span :class="['px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md', getCategoryColor(item.category)]">
            {{ item.category }}
          </span>
          <span class="text-sm font-medium text-slate-500">
            {{ item.date }}
          </span>
        </div>
        
        <h2 class="text-2xl font-bold text-slate-900 mb-4 leading-tight">
          {{ item.title }}
        </h2>
        
        <p class="text-slate-600 mb-8 flex-grow leading-relaxed">
          {{ item.excerpt }}
        </p>
        
        <button class="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition-colors mt-auto w-max group">
          Lire l'article
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </article>
    </div>
    <div v-else class="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100">
      <p class="text-xl text-slate-500 font-medium">Récupération des actualités en cours...</p>
    </div>
  </div>
</template>

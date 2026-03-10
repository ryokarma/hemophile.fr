<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
      <NuxtLink to="/" class="text-2xl font-bold text-blue-900">
        Hémophile.fr
      </NuxtLink>
      
      <nav class="flex gap-4 md:gap-6 items-center">
        <NuxtLink to="/comprendre" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">Comprendre</NuxtLink>
        <NuxtLink to="/quotidien" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">Quotidien</NuxtLink>
        <NuxtLink to="/ressources" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">Ressources</NuxtLink>
        <NuxtLink to="/pros" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">Pros</NuxtLink>
      </nav>

      <div>
        <NuxtLink to="/urgences" class="bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-700 transition-colors inline-block">
          URGENCES
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

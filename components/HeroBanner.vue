<template>
  <section class="bg-blue-50 py-20 px-4">
    <div class="container mx-auto max-w-4xl text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-blue-900 mb-6 leading-tight">
        L'information claire et fiable sur l'hémophilie
      </h1>
      <p class="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
        Découvrez des ressources adaptées et validées par des experts pour mieux comprendre, accompagner ou vivre au quotidien avec l'hémophilie.
      </p>
      <div class="flex flex-col sm:flex-row justify-center gap-4">
        <NuxtLink to="/comprendre" class="bg-blue-600 text-white font-bold py-3 px-6 rounded hover:bg-blue-700 transition-colors">
          Je suis un patient / proche
        </NuxtLink>
        <NuxtLink to="/pros" class="border-2 border-blue-600 text-blue-600 font-bold py-3 px-6 rounded hover:bg-blue-50 transition-colors">
          Je suis un professionnel de santé
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

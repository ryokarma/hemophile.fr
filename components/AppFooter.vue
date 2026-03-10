<template>
  <footer class="bg-slate-900 text-slate-300 py-10">
    <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 class="text-lg font-bold text-white mb-4">À propos</h3>
        <p class="text-sm leading-relaxed">
          Hémophile.fr est un portail d'information médical de référence, conçu pour accompagner les patients dans leur vie quotidienne et fournir des ressources fiables aux professionnels de santé.
        </p>
      </div>
      <div>
        <h3 class="text-lg font-bold text-white mb-4">Liens rapides</h3>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="/comprendre" class="hover:text-white transition-colors">Comprendre l'hémophilie</NuxtLink></li>
          <li><NuxtLink to="/quotidien" class="hover:text-white transition-colors">Vivre au quotidien</NuxtLink></li>
          <li><NuxtLink to="/ressources" class="hover:text-white transition-colors">Ressources et actualités</NuxtLink></li>
          <li><NuxtLink to="/pros" class="hover:text-white transition-colors">Espace réservé aux professionnels</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-lg font-bold text-white mb-4">Mentions légales / Confidentialité</h3>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="#" class="hover:text-white transition-colors">Mentions légales</NuxtLink></li>
          <li><NuxtLink to="#" class="hover:text-white transition-colors">Politique de confidentialité</NuxtLink></li>
          <li><NuxtLink to="#" class="hover:text-white transition-colors">Gestion des cookies</NuxtLink></li>
          <li><NuxtLink to="#" class="hover:text-white transition-colors">Nous contacter</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="container mx-auto px-4 mt-8 pt-6 border-t border-slate-700 text-sm text-center">
      © {{ new Date().getFullYear() }} Hémophile.fr - Tous droits réservés.
    </div>
  </footer>
</template>

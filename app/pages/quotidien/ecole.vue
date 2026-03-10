<script setup lang="ts">
import { CheckCircle } from 'lucide-vue-next'

useSeoMeta({
  title: 'Enfance & Scolarité',
  description: 'Informations concernant la scolarité et l\'enfance des personnes atteintes d\'hémophilie.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12 prose prose-slate leading-relaxed">
    <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 font-headings tracking-tight">
      Enfance & Scolarité
    </h1>
    <p class="text-lg text-slate-700 mb-8">
      L'accueil d'un enfant hémophile à l'école est primordial pour son développement. En France, la mise en place d'un <strong>PAI (Projet d'Accueil Individualisé)</strong> est essentielle. Ce document relie la famille, l'établissement scolaire et le médecin scolaire ; il précise concrètement les adaptations nécessaires, le traitement médical et la conduite à adopter en cas d'urgence, assurant ainsi une scolarité en toute sérénité.
    </p>

    <h2 class="text-2xl font-bold text-slate-800 mb-4">Les bons réflexes pour les enseignants</h2>
    <ul class="space-y-4 not-prose">
      <li class="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <CheckCircle class="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900">Que faire en cas de choc ?</strong>
          <span class="text-slate-600 text-sm">Appliquer de la glace, surélever le membre en cas de coup sur une articulation, et prévenir immédiatement les parents. Si choc à la tête, c'est une urgence.</span>
        </div>
      </li>
      <li class="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <CheckCircle class="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900">Gestion du sport à l'école</strong>
          <span class="text-slate-600 text-sm">Le sport n'est pas interdit ! Adapter les activités selon les préconisations du médecin (privilégier natation, éviter les sports de contact direct).</span>
        </div>
      </li>
      <li class="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <CheckCircle class="w-6 h-6 text-orange-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900">Où ranger la trousse d'urgence</strong>
          <span class="text-slate-600 text-sm">Elle doit être dans un endroit sûr, accessible en permanence (pas sous clé), à l'abri de la chaleur, et tout le personnel éducatif doit connaître son emplacement.</span>
        </div>
      </li>
    </ul>
  </div>
</template>

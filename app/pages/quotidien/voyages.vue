<script setup lang="ts">
import { CheckCircle } from 'lucide-vue-next'

useSeoMeta({
  title: 'Voyages & Déplacements',
  description: 'Conseils pratiques et checklist pour voyager avec l\'hémophilie.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12 prose prose-slate leading-relaxed">
    <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 font-headings tracking-tight">
      Voyages & Déplacements
    </h1>
    <p class="text-lg text-slate-700 mb-8">
      Voyager avec l'hémophilie nécessite quelques précautions, mais une bonne préparation permet de profiter pleinement et sereinement de son séjour en France comme à l'étranger.
    </p>

    <h2 class="text-2xl font-bold text-slate-800 mb-6">Checklist avant le départ</h2>
    <ul class="space-y-4 not-prose">
      <li class="flex items-start gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <CheckCircle class="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900 text-lg mb-1">Certificat de douane bilingue</strong>
          <span class="text-slate-600">Demander à votre médecin un certificat justifiant la nécessité de transporter votre matériel médical et vos traitements, indispensable lors des contrôles de sécurité aux aéroports.</span>
        </div>
      </li>
      <li class="flex items-start gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <CheckCircle class="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900 text-lg mb-1">Transport des facteurs de coagulation</strong>
          <span class="text-slate-600">Gardez toujours vos produits <strong class="text-red-600">en cabine</strong> avec vous. Il ne faut jamais les placer en soute en raison du risque de gel ou de perte des bagages.</span>
        </div>
      </li>
      <li class="flex items-start gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <CheckCircle class="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900 text-lg mb-1">Carte d'hémophile</strong>
          <span class="text-slate-600">Gardez sur vous votre carte indiquant votre type d'hémophilie (A ou B) et sa sévérité. Pensez à l'actualiser.</span>
        </div>
      </li>
      <li class="flex items-start gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <CheckCircle class="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <strong class="block text-slate-900 text-lg mb-1">Repérage du CRTH local</strong>
          <span class="text-slate-600">Localisez le Centre de Traitement des Maladies Hémorragiques le plus proche de votre lieu de villégiature et enregistrez leurs coordonnées.</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-6xl mx-auto px-6 py-12">
    <div class="mb-10 text-center max-w-3xl mx-auto">
      <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 font-headings tracking-tight">
        Droits, Assurances & Démarches
      </h1>
      <p class="text-lg text-slate-600">
        Comprendre vos droits est essentiel pour vivre avec l'hémophilie. Découvrez les aides disponibles, les démarches pour vous protéger et sécuriser votre avenir.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      
      <!-- Carte ALD -->
      <div class="flex flex-col bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300">
        <div class="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
        <h2 class="text-xl font-bold text-slate-900 mb-3">ALD (Affection Longue Durée)</h2>
        <p class="text-slate-600 flex-grow mb-6 leading-relaxed">
          L'hémophilie fait partie de la liste des ALD 30 (Affection de Longue Durée). Ce statut permet une prise en charge à 100% par l'Assurance Maladie pour les soins liés à votre pathologie. Le protocole de soins est établi par votre médecin traitant en concertation avec le centre de traitement.
        </p>
        <button class="mt-auto inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-red-50 text-red-600 font-semibold py-3 px-4 rounded-xl transition-colors border border-slate-200 hover:border-red-200 w-full group">
          En savoir plus
          <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <!-- Carte Assurances -->
      <div class="flex flex-col bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300">
        <div class="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        </div>
        <h2 class="text-xl font-bold text-slate-900 mb-3">Assurances & Prêts</h2>
        <p class="text-slate-600 flex-grow mb-6 leading-relaxed">
          L'accès à l'assurance emprunteur peut être encadré par la convention AERAS (S'Assurer et Emprunter avec un Risque Aggravé de Santé). Découvrez comment monter votre dossier, les surprimes éventuelles et vos options de garanties pour vos projets immobiliers.
        </p>
        <button class="mt-auto inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-blue-50 text-blue-600 font-semibold py-3 px-4 rounded-xl transition-colors border border-slate-200 hover:border-blue-200 w-full group">
          En savoir plus
          <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <!-- Carte RQTH -->
      <div class="flex flex-col bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-300">
        <div class="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
        </div>
        <h2 class="text-xl font-bold text-slate-900 mb-3">Reconnaissance RQTH</h2>
        <p class="text-slate-600 flex-grow mb-6 leading-relaxed">
          La Reconnaissance de la Qualité de Travailleur Handicapé (RQTH) permet de faire valoir des droits spécifiques pour l'aménagement de votre poste de travail. Découvrez les étapes de la demande auprès de la MDPH et les aides professionnelles existantes.
        </p>
        <button class="mt-auto inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-emerald-50 text-emerald-600 font-semibold py-3 px-4 rounded-xl transition-colors border border-slate-200 hover:border-emerald-200 w-full group">
          En savoir plus
          <ChevronRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'URGENCES - Conduite à tenir',
  description: 'Numéros et protocoles d\'urgence en cas d\'accident grave ou de saignement majeur pour les patients hémophiles. Contactez immédiatement le 15.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12">
    <h1 class="text-4xl md:text-5xl font-extrabold text-red-600 mb-6 uppercase tracking-tight">
      Urgences - Conduite à tenir
    </h1>
    
    <div class="bg-red-50 border-4 border-red-500 rounded-3xl p-8 mb-8 shadow-sm">
      <div class="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
        <div class="bg-red-600 text-white rounded-2xl w-28 h-28 flex items-center justify-center shrink-0 font-black text-5xl shadow-md">
          15
        </div>
        <div>
          <h2 class="text-3xl font-bold text-red-700 mb-3 block">APPELEZ LE 15 (SAMU)</h2>
          <p class="text-xl text-red-900 leading-relaxed font-medium">
            En cas de traumatisme grave (tête, cou, ventre) ou de saignement que vous ne parvenez pas à contrôler, contactez immédiatement le SAMU.
            Signalez d'emblée que vous (ou la victime) êtes <strong class="font-extrabold underline">hémophile</strong> et précisez le type (A ou B) ainsi que sa sévérité.
          </p>
        </div>
      </div>
    </div>

    <div class="bg-slate-50 border border-slate-200 rounded-3xl p-8">
      <h3 class="text-2xl font-bold text-slate-800 mb-4 flex items-center justify-center md:justify-start gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        Prévenez votre CRTH
      </h3>
      <p class="text-lg text-slate-700 leading-relaxed text-center md:text-left">
        Dès que possible après avoir contacté les secours, prévenez le médecin d'astreinte de votre Centre Régional de Traitement de l'Hémophilie (CRTH). Ce sont eux qui dialogueront avec les urgentistes pour guider le protocole médical et ajuster le dosage des facteurs de coagulation.
      </p>
    </div>
  </div>
</template>

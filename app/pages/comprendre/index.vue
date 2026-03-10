<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-12 prose prose-slate leading-relaxed">
    <h1 class="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 font-headings tracking-tight">Comprendre l'hémophilie</h1>
    <p class="text-lg text-slate-700 mb-8 font-medium">
      L'hémophilie est une maladie hémorragique rare, héréditaire, caractérisée par l'incapacité du sang à coaguler correctement. Découvrez les causes, les symptômes et les différents types de cette affection.
    </p>

    <!-- Section: Hémophilie A et B -->
    <h2 class="text-3xl font-bold text-slate-800 mt-12 mb-6">La différence : Hémophilie A et B</h2>
    <div class="not-prose grid md:grid-cols-2 gap-6 mb-12">
      <div class="bg-red-50 p-6 rounded-2xl border border-red-100">
        <h3 class="text-xl font-bold text-red-700 mb-2">Hémophilie A</h3>
        <p class="text-red-900 mb-3 text-sm">
          Forme la plus courante. Elle est due à un déficit ou à une absence de la protéine coagulante appelée <strong>Facteur VIII</strong> (8).
        </p>
        <ul class="space-y-1 text-sm text-red-800">
          <li class="flex items-center gap-2"><div class="w-1.5 h-1.5 rounded-full bg-red-500"></div> Environ 80 à 85% des cas</li>
          <li class="flex items-center gap-2"><div class="w-1.5 h-1.5 rounded-full bg-red-500"></div> Liée au chromosome X</li>
        </ul>
      </div>
      
      <div class="bg-blue-50 p-6 rounded-2xl border border-blue-100">
        <h3 class="text-xl font-bold text-blue-700 mb-2">Hémophilie B</h3>
        <p class="text-blue-900 mb-3 text-sm">
          Moins fréquente, elle est causée par un déficit ou l'absence d'une autre protéine, le <strong>Facteur IX</strong> (9).
        </p>
        <ul class="space-y-1 text-sm text-blue-800">
          <li class="flex items-center gap-2"><div class="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Environ 15 à 20% des cas</li>
          <li class="flex items-center gap-2"><div class="w-1.5 h-1.5 rounded-full bg-blue-500"></div> "Maladie de Christmas"</li>
        </ul>
      </div>
    </div>

    <!-- Section: Les niveaux de sévérité -->
    <h2 class="text-3xl font-bold text-slate-800 mt-12 mb-6">Les niveaux de sévérité</h2>
    <p class="text-slate-700 mb-6">
      La gravité de l'hémophilie dépend du taux de facteur de coagulation présent dans le sang. Elle est généralement la même chez tous les membres atteints d'une même famille. Par convention, on définit la maladie en 3 degrés de sévérité.
    </p>

    <div class="not-prose grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
      <div class="bg-white p-5 rounded-2xl border-2 border-rose-200 shadow-sm relative overflow-hidden group hover:border-rose-400 transition-colors">
        <div class="absolute top-0 left-0 w-full h-1 bg-rose-500"></div>
        <h3 class="text-lg font-bold text-slate-800 mb-1">Sévère</h3>
        <span class="inline-block bg-rose-100 text-rose-800 text-xs font-bold px-2 py-1 rounded mb-3">Taux &lt; 1%</span>
        <p class="text-sm text-slate-600">Saignements spontanés fréquents, souvent dans les articulations et les muscles sans cause apparente.</p>
      </div>

      <div class="bg-white p-5 rounded-2xl border-2 border-amber-200 shadow-sm relative overflow-hidden group hover:border-amber-400 transition-colors">
        <div class="absolute top-0 left-0 w-full h-1 bg-amber-500"></div>
        <h3 class="text-lg font-bold text-slate-800 mb-1">Modérée</h3>
        <span class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded mb-3">Taux 1% à 5%</span>
        <p class="text-sm text-slate-600">Saignements prolongés suite à une blessure, une chirurgie ou un traumatisme. Saignements spontanés rares.</p>
      </div>

      <div class="bg-white p-5 rounded-2xl border-2 border-emerald-200 shadow-sm relative overflow-hidden group hover:border-emerald-400 transition-colors">
        <div class="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
        <h3 class="text-lg font-bold text-slate-800 mb-1">Mineure</h3>
        <span class="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded mb-3">Taux 5% à 40%</span>
        <p class="text-sm text-slate-600">Saignements anormaux uniquement lors de traumatismes majeurs ou de chirurgies. Parfois diagnostiquée tardivement.</p>
      </div>
    </div>

    <!-- Section: Les traitements -->
    <h2 class="text-3xl font-bold text-slate-800 mt-12 mb-6">Les traitements</h2>
    <div class="not-prose grid grid-cols-1 gap-4">
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start">
        <div class="w-12 h-12 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <h3 class="text-lg font-bold text-slate-800 mb-1">La prophylaxie</h3>
          <p class="text-slate-600 text-sm">Administration régulière de facteur de coagulation pour prévenir les saignements, particulièrement dans les articulations, et préserver le capital articulaire à long terme.</p>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start">
        <div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div>
          <h3 class="text-lg font-bold text-slate-800 mb-1">Traitement à la demande</h3>
          <p class="text-slate-600 text-sm">Injection de facteur de coagulation, uniquement lorsqu'un saignement se produit, pour l'arrêter le plus rapidement possible et éviter les complications.</p>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start">
        <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
        </div>
        <div>
          <h3 class="text-lg font-bold text-slate-800 mb-1">Thérapie génique</h3>
          <p class="text-slate-600 text-sm">Nouvelle approche innovante visant à introduire un gène fonctionnel pour permettre au corps de produire son propre facteur.</p>
        </div>
      </div>
    </div>
  </div>
</template>

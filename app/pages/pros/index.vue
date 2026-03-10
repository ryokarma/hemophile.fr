<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-16">
    
    <header class="border-b-4 border-slate-900 pb-8 mb-12">
      <h1 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4 uppercase">
        Espace Professionnels de Santé & Recherche
      </h1>
      <p class="text-xl text-slate-600 font-medium">
        Ressources médicales, directives cliniques et avancées de la recherche sur les pathologies hémorragiques.
      </p>
    </header>

    <div class="space-y-16">
      
      <!-- Section: Ressources cliniques -->
      <section>
        <div class="flex items-center gap-4 mb-8">
          <div class="w-2 h-8 bg-blue-700"></div>
          <h2 class="text-3xl font-bold text-slate-900">Ressources cliniques</h2>
        </div>
        
        <p class="text-slate-700 mb-8 max-w-3xl text-lg">
          Outils et recommandations destinés aux médecins généralistes, urgentistes et spécialistes pour la prise en charge des patients hémophiles en situation d'urgence ou de routine clinique.
        </p>

        <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <li class="group bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between hover:bg-slate-100 transition-colors">
            <div>
              <h3 class="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-red-600"></span>
                Protocoles d'Urgence
              </h3>
              <p class="text-slate-600 text-sm">Prise en charge immédiate des traumatismes et hémorragies sévères.</p>
            </div>
            <a href="https://www.orpha.net/pdfs/data/patho/Emg/Int/fr/Hemophilie_FR_fr_EMG_ORPHA448.pdf" class="mt-6 flex items-center justify-between text-blue-700 font-semibold group-hover:text-blue-900 mt-auto">
              Consulter le PDF
              <ChevronRight class="w-5 h-5" />
            </a>
          </li>
          
          <li class="group bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between hover:bg-slate-100 transition-colors">
            <div>
              <h3 class="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                Calculateurs de posologie
              </h3>
              <p class="text-slate-600 text-sm">Outils d'ajustement des doses de facteurs de coagulation (VIII et IX).</p>
            </div>
            <a href="https://www.wapps-hemo.org/" class="mt-6 flex items-center justify-between text-blue-700 font-semibold group-hover:text-blue-900 mt-auto">
              Accéder à l'outil
              <ChevronRight class="w-5 h-5" />
            </a>
          </li>

          <li class="group bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between hover:bg-slate-100 transition-colors">
            <div>
              <h3 class="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-teal-600"></span>
                Guide de chirurgie
              </h3>
              <p class="text-slate-600 text-sm">Recommandations pré- et post-opératoires pour les interventions programmées.</p>
            </div>
            <a href="https://www.has-sante.fr/upload/docs/application/pdf/2023-06/pnds_hemophilie_2023.pdf" class="mt-6 flex items-center justify-between text-blue-700 font-semibold group-hover:text-blue-900 mt-auto">
              Consulter le PDF
              <ChevronRight class="w-5 h-5" />
            </a>
          </li>

          <li class="group bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between hover:bg-slate-100 transition-colors">
            <div>
              <h3 class="font-bold text-slate-900 text-lg mb-2 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-purple-600"></span>
                Annuaire des CRTH
              </h3>
              <p class="text-slate-600 text-sm">Centres Régionaux de Traitement des Hémophiles en France.</p>
            </div>
            <a href="https://mhemo.fr/parcours-patients/trouver-un-centre/" class="mt-6 flex items-center justify-between text-blue-700 font-semibold group-hover:text-blue-900 mt-auto">
              Voir l'annuaire
              <ChevronRight class="w-5 h-5" />
            </a>
          </li>
        </ul>
      </section>

      <!-- Section: Protocoles et Recherche en cours -->
      <section>
        <div class="flex items-center gap-4 mb-8">
          <div class="w-2 h-8 bg-slate-900"></div>
          <h2 class="text-3xl font-bold text-slate-900">Protocoles et Recherche en cours</h2>
        </div>

        <div class="bg-white border-2 border-slate-900 p-8 shadow-sm">
          <p class="text-slate-700 mb-6 font-medium">Les essais cliniques en cours visent à améliorer les options thérapeutiques. Voici les axes principaux :</p>
          
          <ul class="space-y-6">
            <li class="flex gap-4 items-start pb-6 border-b border-slate-200 last:border-0 last:pb-0">
              <div class="p-2 bg-slate-100 rounded text-slate-900 font-bold shrink-0">
                01
              </div>
              <div>
                <h4 class="text-xl font-bold text-slate-900 mb-1">Thérapie génique (Hémophilie A & B)</h4>
                <p class="text-slate-600 leading-relaxed">
                  Évaluation de l'efficacité et de la sécurité à long terme des vecteurs AAV pour l'expression endogène des facteurs de coagulation, avec un suivi des réductions du taux de saignement annuel (ABR).
                </p>
              </div>
            </li>
            
            <li class="flex gap-4 items-start pb-6 border-b border-slate-200 last:border-0 last:pb-0">
              <div class="p-2 bg-slate-100 rounded text-slate-900 font-bold shrink-0">
                02
              </div>
              <div>
                <h4 class="text-xl font-bold text-slate-900 mb-1">Thérapies de substitution innovantes</h4>
                <p class="text-slate-600 leading-relaxed">
                  Essais sur des molécules mimétiques du facteur VIII (ex: anticorps bispécifiques) administrables en sous-cutané avec une demi-vie prolongée, offrant une meilleure compliance patient.
                </p>
              </div>
            </li>

            <li class="flex gap-4 items-start pb-6 border-b border-slate-200 last:border-0 last:pb-0">
              <div class="p-2 bg-slate-100 rounded text-slate-900 font-bold shrink-0">
                03
              </div>
              <div>
                <h4 class="text-xl font-bold text-slate-900 mb-1">Inhibiteurs de la voie des anticoagulants naturels</h4>
                <p class="text-slate-600 leading-relaxed">
                  Ciblage de l'antithrombine, du TFPI (Tissue Factor Pathway Inhibitor) ou de la protéine C activée pour rééquilibrer l'hémostase, quel que soit le type d'hémophilie.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

    </div>
  </div>
</template>

<template>
    <!-- Section avec protection overflow globale -->
    <section class="relative w-full max-w-full overflow-x-hidden overflow-hidden" data-aos="zoom-in-up">
        <!-- Conteneur gradient avec overflow protection -->
        <div class="absolute top-0 inset-x-0 h-64 flex items-start overflow-hidden max-w-full">
     <div class="h-24 w-2/3 max-w-full bg-gradient-to-br from-[#3700b8] blur-2xl invisible opacity-40"></div>
     <div class="h-20 w-3/5 max-w-full bg-gradient-to-r from-[#670ccf] opacity-40 blur-2xl"></div>
    </div>
         <!-- Container principal avec protection overflow -->
         <div class="w-full px-3 xs:px-4 sm:px-6 md:px-10 lg:px-8 max-w-screen-lg lg:max-w-screen-xl mx-auto relative overflow-hidden">
            <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 xl:gap-14 relative pt-12 xs:pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-24 lg:pb-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto w-full overflow-hidden">
                <!-- Colonne texte avec protection overflow -->
                <div class="lg:py-6 w-full max-w-full overflow-hidden">
                    <div class="text-center lg:text-left w-full overflow-hidden">
                         <h1 class="pt-4 text-white font-bold text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight break-words w-full">
                         Hi, Je suis   <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary  to-orange-500">
                                   Prince BONGO
                             </span>
                         </h1>
                     </div>     
                     <p class="text-gray-300 pt-4 sm:pt-6 md:pt-8 text-center lg:text-left mx-auto max-w-xl text-sm xs:text-base sm:text-lg leading-relaxed px-2 sm:px-0 break-words w-full">
                        Développeur Fullstack passionné par la création d'applications web modernes,
                         efficaces et intuitives.Du design côté frontend à la
                          logique backend, je transforme des idées en solutions digitales
                           concrètes. Bienvenue sur mon portfolio ! </p>
                         <div class="flex items-center gap-2 xs:gap-3 pt-6 sm:pt-9 flex-col sm:flex-row sm:w-max sm:mx-auto lg:mx-0 w-full px-2 sm:px-0">
                       <button class="px-4 xs:px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full relative group w-full sm:w-max flex justify-center text-sm sm:text-base">
                    <span class="absolute inset-0 rounded-3xl group-hover:scale-105 origin-center transition-all ease-in-out bg-primary border-2 border-radius text-amber-500"></span>
                            <span class="relative flex items-center justify-center text-white">Hire Me</span>
                        </button>
                    <button class="border border-primary px-4 xs:px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full relative group w-full sm:w-max flex justify-center text-white text-sm sm:text-base">
                <div class="hover:scale-105 transition-all ease-in-out flex justify-center items-center relative">
            <div class="svg-container">

            <svg class="download-icon" width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path class="download-arrow" d="M13 9L9 13L5 9M9 13V1" stroke=" #f59e0b " stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1 17V18C1 19.1 1.9 20 3 20H15C16.1 20 17 19.1 17 18V17" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" />
        </svg>
        <div class="download-loader text-white hidden"></div>
</div>
                <span @click="handleDownloadClick" class="pl-2 text-primary cursor-pointer">Télécharger mon CV</span>
            </div>
           </button>
                    <button @click="openCVModal" class="border border-orange-500 px-4 xs:px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full relative group w-full sm:w-max flex justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 text-sm sm:text-base">
                        <span class="flex items-center">
                            👁️ Voir mon CV
                        </span>
                    </button>
                 </div>
                     
                     <!-- Image pour mobile et tablette - PROTECTION MAXIMALE CONTRE DÉBORDEMENT -->
                     <div class="flex justify-center items-center mt-6 sm:mt-8 md:mt-10 lg:hidden w-full max-w-full overflow-hidden px-2">
                         <div class="relative p-[3px] xs:p-[4px] sm:p-[5px] rounded-full bg-gradient-to-tr from-primary to-orange-500 shadow-2xl hover:shadow-[#3700b8]/50 transition-shadow duration-300 w-full max-w-[160px] xs:max-w-[200px] sm:max-w-[260px] md:max-w-[300px] aspect-square overflow-hidden">
                             <img 
                                 :src="heroPhoto" 
                                 alt="Prince BONGO - Développeur Fullstack" 
                                 loading="eager" 
                                 decoding="async" 
                                 class="w-full h-full max-w-full max-h-full aspect-square rounded-full object-cover object-top border-2 xs:border-[3px] sm:border-4 border-[#111827] transition-transform duration-300 hover:scale-105"
                             >
                         </div>
                     </div>
                </div>
                
                <!-- Image pour desktop - PROTECTION MAXIMALE CONTRE DÉBORDEMENT -->
                <div class="hidden lg:flex lg:items-center lg:justify-center xl:justify-end relative w-full max-w-full overflow-hidden">
                    <!-- Effet de blur en arrière-plan avec protection -->
                    <div class="absolute z-0 top-1/2 -translate-y-1/2 w-5/6 max-w-full right-0 h-[calc(8px+2px)] bg-gradient-to-tr opacity-25 from-[#570cac] to-primary blur overflow-hidden"></div>

                    <!-- Conteneur de la photo avec protection totale -->
                    <div class="relative z-30 p-[4px] rounded-full bg-gradient-to-tr from-primary to-orange-500 shadow-2xl hover:shadow-[#3700b8]/50 transition-all duration-300 w-full max-w-[320px] lg:max-w-[380px] xl:max-w-[420px] 2xl:max-w-[480px] aspect-square overflow-hidden">
                        <img 
                            :src="heroPhoto" 
                            alt="Prince BONGO - Développeur Fullstack" 
                            loading="eager" 
                            decoding="async" 
                            class="w-full h-full max-w-full max-h-full aspect-square rounded-full object-cover object-top border-4 border-[#111827] transition-transform duration-300 hover:scale-105"
                        >
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Modal CV -->
    <CVModal :isOpen="showCVModal" :startEmailFlow="startEmailFlow" @close="closeCVModal" />
    </template>
    
    <script setup>
    import { ref } from 'vue'
    import heroPhoto from '@/assets/Prince.jpg'
import CVModal from './CVModal.vue'

const showCVModal = ref(false)
const startEmailFlow = ref(false)

const openCVModal = () => {
    showCVModal.value = true
}

const closeCVModal = () => {
    showCVModal.value = false
    startEmailFlow.value = false
}

const handleDownloadClick = () => {
    // Démarre directement le flux d'envoi par email
    startEmailFlow.value = true
    openCVModal()
}
    </script>
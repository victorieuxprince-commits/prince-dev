<template>
    <section class="relative w-full" data-aos="zoom-in-up">
        <div class="absolute top-0 inset-x-0 h-64 flex items-start">
     <div class="h-24 w-2/3 bg-gradient-to-br from-[#3700b8] blur-2xl invisible opacity-40"></div>
     <div class="h-20 w-3/5 bg-gradient-to-r from-[#670ccf] opacity-40 blur-2xl"></div>
    </div>
         <div class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-screen-lg lg:max-w-screen-xl mx-auto relative">
            <div class="grid lg:grid-cols-2 gap-10 xl:gap-14 relative pt-24 pb-32 lg:pb-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">
                <div class="lg:py-6">
                    <div class="text-center lg:text-left">
                         <h1 class="pt-4 text-white font-bold text-4xl md:text-5xl lg:text-6xl">
                         Hi, Je suis   <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary  to-orange-500">
                                   Prince BONGO
                             </span>
                         </h1>
                     </div>     
                     <p class="text-gray-300 pt-8 text-center lg:text-left mx-auto max-w-xl">
                        Développeur Fullstack passionné par la création d'applications web modernes,
                         efficaces et intuitives.Du design côté frontend à la
                          logique backend, je transforme des idées en solutions digitales
                           concrètes. Bienvenue sur mon portfolio ! </p>
                         <div class="flex items-center gap-3 pt-9 flex-col  sm:flex-row sm:w-max sm:mx-auto lg:mx-0 ">
                       <button class="px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center">
                    <span class="absolute inset-0 rounded-3xl group-hover:scale-105 origin-center transition-all ease-in-out bg-primary border-2 border-radius text-amber-500"></span>
                            <span class="relative flex items-center justify-center text-white">Hire Me</span>
                        </button>
                    <button class=" border border-primary px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center text-white">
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
                    <button @click="openCVModal" class="border border-orange-500 px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300">
                        <span class="flex items-center">
                            👁️ Voir mon CV
                        </span>
                    </button>
                 </div>
                     </div>
                     
                     <!-- Image pour mobile - visible seulement sur mobile -->
                     <div class="flex justify-center mt-8 lg:hidden">
                         <div class="p-[3px] rounded-full bg-gradient-to-tr from-primary to-orange-500 shadow-2xl">
                             <img :src="heroPhoto" alt="Hero" loading="eager" decoding="async" class="w-[280px] h-[280px] rounded-full object-cover object-top border-4 border-[#111827]">
                         </div>
                     </div>
            </div>
         </div>
                    <!-- Image pour desktop - visible seulement sur desktop -->
                    <div class="hidden lg:block lg:h-full md:flex">

<div class="absolute z-0 top-1/2 -translate-y-1/2 w-5/6 right-0 h-[calc(8px+2px)] bg-gradient-to-tr opacity-25 from-[#570cac] to-primary blur"></div>

<div class="absolute z-30 -translate-y-1/2 top-1/2 lg:right-0 md:right-12 sm:right-8 p-[3px] rounded-full bg-gradient-to-tr from-primary to-orange-500 shadow-2xl">
<img :src="heroPhoto" alt="Hero" loading="eager" decoding="async" class="w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] md:w-[400px] md:h-[400px] lg:w-[460px] lg:h-[460px] rounded-full object-cover object-top border-4 border-[#111827]">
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
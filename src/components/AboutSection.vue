
<template>
    <section class="text-white pt-8 sm:pt-12 md:pt-18 relative overflow-hidden" id="about">
        <!-- Position absolue responsive - ajustée pour mobile -->
        <div class="absolute z-0 top-[60rem] sm:top-[70rem] md:top-[80rem] lg:top-[93rem] inset-x-0 h-64 flex items-start overflow-hidden">
            <div class="h-24 w-64 bg-gradient-to-br from-primary via-secondary blur-2xl to-[#578cac] opacity-20"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start py-6 sm:py-12 md:py-16 px-3 xs:px-4 xl:gap-16 xl:px-16 z-10 relative">
            <div data-aos="flip-right" class="w-full overflow-hidden">
                <h2 class="text-2xl xs:text-3xl sm:text-4xl font-bold text-white text-left mb-4 sm:mb-6 md:mb-8">Mon Parcours</h2>
                <div class="space-y-4 sm:space-y-6 md:space-y-8 py-4 sm:py-6 md:py-8">
                    <div 
                        v-for="element in education" 
                        :key="element.id"
                        class="flex items-center w-full md:w-[90%] lg:w-[80%] rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-3 xs:p-4 overflow-hidden"
                    >
                        <!-- Image avec protection totale contre débordement -->
                        <div class="w-16 xs:w-20 sm:w-1/4 flex-shrink-0 overflow-hidden max-w-full">
                            <img :src="graduationIcon" alt="graduation-cap" class="w-full h-full max-w-full max-h-full object-contain">
                        </div>
                        
                        <div class="flex-1 pl-3 xs:pl-4">
                            <h3 class="text-base xs:text-lg sm:text-xl md:text-2xl font-semibold uppercase text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary lg:text-xl">
                                {{ element.School }}
                            </h3>
                            <p class="text-white text-sm xs:text-base">{{ element.program }}</p>
                            <p class="text-white text-sm xs:text-base">{{ element.year }}</p>
                        </div>   
                    </div>
                </div>
            </div> 
            
            <div class="mt-6 md:mt-0 text-left z-10 h-full" data-aos="flip-right">
                <h2 class="text-2xl xs:text-3xl sm:text-4xl font-bold text-white text-center md:text-center mb-3 sm:mb-4">
                En Savoir plus 
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"></span>
                </h2>
                <p class="text-sm xs:text-base lg:text-lg mt-4 sm:mt-6 md:mt-8 py-4 sm:py-6 md:py-8 leading-relaxed">
                    Développeur web passionné et entrepreneur digital, je crée des solutions 
                    
                numériques innovantes tout en maîtrisant la monétisation des réseaux sociaux (TikTok, YouTube)
                et l'automatisation de business en ligne.Formé en développement web (JavaScript, Vue.js)
                 et en marketing digital à Afri01Digital Système, je combine compétences techniques, 
                 esprit entrepreneurial et leadership pour mener des projets digitaux à fort impact.
                  Étudiant en Mathématiques et Informatique à l'Université d'Abomey-Calavi, je continue à renforcer mes
                    compétences en programmation, analyse de données et résolution de problèmes complexes.Avec plus de 15 
                    d'expérience en vente et des participations à des challenges d'art oratoire, je transforme mes idées en résultats 
                        concrets et inspire d'autres jeunes à réussir dans le digital.
                </p>
                <div class="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 max-w-lg pt-4 sm:pt-6 md:pt-8 mx-auto md:mx-0">
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-2 xs:p-3">
                        <h3 class="text-white font-bold text-lg xs:text-xl sm:text-2xl lg:text-3xl">12</h3>
                        <p class="text-xs xs:text-sm sm:text-base text-gray-300">Client satisfait</p>
                    </div>
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-2 xs:p-3">
                        <h3 class="text-white font-bold text-lg xs:text-xl sm:text-2xl lg:text-3xl">15</h3>
                        <p class="text-xs xs:text-sm sm:text-base text-gray-300">Projet</p>
                    </div>
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-2 xs:p-3">
                        <h3 class="text-white font-bold text-lg xs:text-xl sm:text-2xl lg:text-3xl">5</h3>
                        <p class="text-xs xs:text-sm sm:text-base text-gray-300">Années d'Exp</p>
                    </div>
                </div> 
            </div>
        </div>
    </section>
</template>
    
<script setup>
import { ref } from 'vue';
import graduationIcon from '../assets/WhatsApp Image 2025-09-23 à 04.17.48_de995bbe.jpg';

const education = ref([
    {
        id: 1,
        School: 'school 1',
        program: 'Software Engineer',
        year: '2022',
    },
    {
        id: 2,
        School: 'school 2',
        program: 'Software Engineer',
        year: '2022',
    },
]);
</script>
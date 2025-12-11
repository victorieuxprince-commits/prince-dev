
<template>
    <section class="text-white pt-18" id="about">
        <div class="absolute z-0 top-[93rem] inset-x-0 h-64 flex items-start">
            <div class="h-24 w-64 bg-gradient-to-br from-primary via-secondary blur-2xl to-[#578cac] opacity-20"></div>
        </div>
        <div class="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16 z-10 relative">
            <div data-aos="flip-right">
                <h2 class="text-4xl font-bold text-white text-left mb-8">Mon Parcours</h2>
                <div class="space-y-8 py-8">
                    <div 
                        v-for="element in education" 
                        :key="element.id"
                        class="flex items-center md:w-[80%] w-full rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-4"
                    >
                        <div class="w-1/4">
                            <img :src="graduationIcon" alt="graduation-cap" class="w-full h-auto">
                        </div>
                        
                        <div class="w-3/4 pl-4">
                            <h3 class="text-2xl font-semibold uppercase text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary lg:text-xl">
                                {{ element.School }}
                            </h3>
                            <p class="text-white">{{ element.program }}</p>
                            <p class="text-white">{{ element.year }}</p>
                        </div>   
                    </div>
                </div>
            </div> 
            
            <div class="mt-4 md:mt-0 text-left z-10 h-full" data-aos="flip-right">
                <h2 class="text-4xl font-bold text-white md:text-center mb-4">
                En Savoir plus 
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"></span>
                </h2>
                <p class="text-base lg:text-lg mt-8 py-8">
                    Développeur web passionné et entrepreneur digital, je crée des solutions 
                    
                numériques innovantes tout en maîtrisant la monétisation des réseaux sociaux (TikTok, YouTube)
                et l’automatisation de business en ligne.Formé en développement web (JavaScript, Vue.js)
                 et en marketing digital à Afri01Digital Système, je combine compétences techniques, 
                 esprit entrepreneurial et leadership pour mener des projets digitaux à fort impact.
                  Étudiant en Mathématiques et Informatique à l’Université d’Abomey-Calavi, je continue à renforcer mes
                    compétences en programmation, analyse de données et résolution de problèmes complexes.Avec plus de 15 
                    d’expérience en vente et des participations à des challenges d’art oratoire, je transforme mes idées en résultats 
                        concrets et inspire d’autres jeunes à réussir dans le digital.
                </p>
                <div class="grid grid-cols-3 gap-4 max-w-lg pt-8">
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-3">
                        <h3 class="text-white font-bold text-xl sm:text-2xl lg:text-3xl">12</h3>
                        <p class="text-sm sm:text-base text-gray-300">Client satisfait</p>
                    </div>
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-3">
                        <h3 class="text-white font-bold text-xl sm:text-2xl lg:text-3xl">15</h3>
                        <p class="text-sm sm:text-base text-gray-300">Projet</p>
                    </div>
                    <div class="text-center rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1641] p-3">
                        <h3 class="text-white font-bold text-xl sm:text-2xl lg:text-3xl">5</h3>
                        <p class="text-sm sm:text-base text-gray-300">Années d'Expérience</p>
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
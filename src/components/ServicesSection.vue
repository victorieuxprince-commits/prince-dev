<template>
    <section class="text-white mt-10 sm:mt-16 md:mt-20" id="services">
        <div class="px-3 xs:px-4 sm:px-6 xl:pl-16">
            <h2 class="text-2xl xs:text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Mes Services</h2>
        </div>
        <div class="py-4 sm:py-8 px-3 xs:px-4 sm:px-6 md:py-16 grid grid-cols-1 gap-4 xs:gap-5 sm:gap-6 pt-6 sm:pt-8 md:pt-12 sm:grid-cols-2 md:gap-8 lg:gap-10 lg:grid-cols-3">
            <div v-for="service in services" :key="service.id" data-aos="fade-up" class="px-4 xs:px-5 sm:px-6 md:px-8 py-6 xs:py-8 sm:py-10 md:py-12 rounded-xl bg-[#111a3e] shadow-lg border border-[#1f1461] overflow-hidden w-full max-w-full">
                <!-- Conteneur icône avec protection totale -->
                <div class="mx-auto h-16 w-16 xs:h-20 xs:w-20 sm:h-24 sm:w-24 text-center xl:w-28 xl:h-28 overflow-hidden max-w-full">
                    <img :src="service.icon" alt="service icon" class="w-full h-full max-w-full max-h-full object-contain">
                </div>
                <div class="text-center w-full max-w-full overflow-hidden">
                    <h3 class="pt-4 xs:pt-6 sm:pt-8 font-semibold uppercase text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-sm xs:text-base sm:text-lg lg:text-xl break-words w-full">
                        {{ service.name }}
                    </h3>
                    <p class="text-grey pt-2 xs:pt-3 sm:pt-4 text-xs xs:text-sm md:text-base group-hover:text-white leading-relaxed break-words w-full">
                        <img :src="service.inlineIcon" alt="icon" class="inline-block w-4 h-4 xs:w-5 xs:h-5 mr-1 xs:mr-2 align-text-top max-w-full">{{ service.description }}
                    </p>
                </div>
            </div>
        </div>                              
    </section>
</template>

<script setup>
import { ref } from 'vue';

const services = ref([
    {
        id: 1,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/source-code.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/source-code.png',
        name: ' Création de sites web professionnels & boutiques en ligne',
        description: 'Développement de sites vitrines, blogs et plateformes e-commerce avec design moderne, responsive et optimisé pour le SEO.'

    },
    {
        id: 2,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/developer.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/developer.png',
        name: 'Applications web interactives & outils personnalisés',
        description: 'Conception d’applications web sur mesure pour automatiser des processus ou créer des plateformes dynamiques (ex. : espace membre, gestion de contenu, dashboards). Compétences utilisées : Vue.js, APIs, développement fullstack.',
    },
    {
        id: 3,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/youtube-play.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/youtube-play.png',
        name: 'Monétisation et croissance sur TikTok & YouTube',
        description: 'Mise en place de stratégies pour monétiser des comptes TikTok/YouTube, augmenter les vues et les abonnés grâce à des techniques de contenu viral et à l’IA. Compétences utilisées : marketing digital.',
    },
    {
        id: 4,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/megaphone.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/megaphone.png',
        name: 'Marketing digital & stratégies de visibilité en ligne',
        description: 'Création de campagnes marketing efficaces sur les réseaux sociaux et Google, optimisation de la visibilité d’entreprises ou de marques personnelles. Compétences utilisées : publicité en ligne, SEO, copywriting, social media marketing.',
    },
    {
        id: 5,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/windows10-personalization.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/windows10-personalization.png',
        name: 'Refonte et optimisation de sites web existants',
        description: 'Amélioration du design, de la performance et de la conversion des sites déjà en ligne pour les rendre plus rapides, modernes et rentables. Compétences utilisées : analyse UX/UI, optimisation SEO, intégration de nouvelles fonctionnalités.',
    },
    {
        id: 6,
        icon: 'https://img.icons8.com/ios-filled/100/ffffff/classroom.png',
        inlineIcon: 'https://img.icons8.com/ios-filled/50/ffffff/classroom.png',
        name: 'Formations & accompagnement digital',
        description: 'Organisation de mini-formations sur la création de sites web, le marketing digital, la monétisation TikTok/YouTube et la gestion de business en ligne pour étudiants et entrepreneurs. Compétences utilisées : pédagogie, expérience pratique en entrepreneuriat digital.',
    },
]);
</script>
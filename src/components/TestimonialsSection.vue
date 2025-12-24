<script setup>
import { ref } from 'vue';
import { Carousel, Navigation, Slide } from 'vue3-carousel';
import 'vue3-carousel/dist/carousel.css';
import bbImage from '@/assets/bb.jpg';
import femmeImage from '@/assets/femme.jpg';
import ph2Image from '@/assets/ph2.jpg';
// carousel settings
const settings = ref({
  itemsToShow:1,
  snapAlign:"center",
})
// breakpoints
const breakpoints=ref({
  375:{
    itemsToShow:1.1,
    snapAlign:'center',
  },
  480:{
    itemsToShow:1.3,
    snapAlign:'center',
  },
  640:{
    itemsToShow:1.8,
    snapAlign:'center',
  },
  768:{
    itemsToShow:2.2,
    snapAlign:'center',
  },
  1024:{
    itemsToShow:3,
    snapAlign:'start',
  }
})
const testimonials=ref([
  {
  id:1,
  fullName :'client 1',
  image: bbImage,
  comment:"Étudiant en informatique – Développement Web « Grâce à Prince, j'ai enfin mon site personnel en ligne ! Il m'a aidé à tout mettre en place avec un design moderne et une vitesse incroyable. Il m'a même expliqué comment gérer le site moi-même. Super pro ! »— Marc A., étudiant en informatique."
},
{
  id:2,
  fullName :'client 2',
  image: femmeImage,
  comment:"Créatrice de contenu TikTok « J'avais 1 000 abonnés avant de le rencontrer. Après sa stratégie et ses conseils, je suis passée à plus de 20 000 abonnés et j'ai activé la monétisation en un mois. Il sait exactement comment faire exploser une page TikTok ! »— Sandra K., créatrice de contenu."
},
{
  id:3,
  fullName :'client 3',
  image: bbImage,
  comment:"Propriétaire de boutique en ligne « Prince m'a créé une boutique en ligne simple à utiliser, intégrée avec un système de paiement automatique. Mes ventes ont augmenté dès la première semaine. Franchement, son travail dépasse mes attentes. »— David E., entrepreneur e-commerce."
},
{
  id:4,
  fullName :'client 4',
  image: ph2Image,
  comment:"Professionnel du marketing digital « Je faisais déjà du marketing, mais il m'a montré comment utiliser TikTok et YouTube pour amener du trafic vers mes offres. Ses astuces sont uniques et m'ont permis d'économiser du temps et de l'argent. » — Fatou M., spécialiste marketing."
},
{
  id:5,
  fullName :'client 5',
  image: bbImage,
  comment:"Jeune entrepreneur « Prince ne se contente pas de livrer un site ou une stratégie. Il forme, il accompagne, il motive. Grâce à lui, j'ai lancé mon premier business en ligne avec confiance et professionnalisme. » — Jean T., entrepreneur débutant."
},
])
</script>

<template> 
<section class="text-white mt-10 sm:mt-16 md:mt-20" id="testimonials" data-aos="zoom-in">
  <h2 class="text-2xl xs:text-3xl sm:text-4xl font-bold text-white text-left mb-3 sm:mb-4 px-3 xs:px-4 sm:px-6 xl:pl-16">Expériences partagées</h2> 
<div class="px-3 xs:px-4 sm:px-6 xl:pl-16">
<Carousel v-bind="settings" :breakpoints="breakpoints">
<Slide v-for="element in testimonials" :key="element.id">
  <div class="carousel_item p-2 xs:p-3 sm:p-4">
    <div class="w-full mx-auto bg-[#111a3e] shadow-lg border border-[#1f1641] p-3 xs:p-4 sm:p-5 text-white font-light mb-4 sm:mb-6 rounded-lg">
      <div class="w-full max-w-full flex mb-2 xs:mb-3 sm:mb-4 items-center overflow-hidden">
        <!-- Avatar avec protection totale -->
        <div class="overflow-hidden rounded-full w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-gray-50 border border-gray-200 flex-shrink-0 max-w-full aspect-square">
          <img :src="element.image" alt="testimonial image" loading="lazy" class="w-full h-full max-w-full max-h-full object-cover aspect-square">
        </div>
        <h6 class="ml-2 xs:ml-3 sm:m-4 font-bold text-xs xs:text-sm uppercase text-white break-words flex-1 min-w-0">{{ element.fullName }}</h6>
      </div>
      <div class="w-full max-w-full overflow-hidden">
        <p class="text-xs xs:text-sm leading-relaxed break-words w-full">
          <span class="text-base xs:text-lg leading-none italic font-bold text-white mr-1"></span>
          {{ element.comment }}
          <span class="text-base xs:text-lg leading-none italic font-bold text-white mr-1"></span> 
        </p>
      </div>
    </div>
  </div>
</Slide>
<template #addons>
  <Navigation/> 
</template>
</Carousel>
</div>
</section>
</template>
<style scoped>
.carousel_prev,.carousel_next {
  color: white !important;
}
</style>
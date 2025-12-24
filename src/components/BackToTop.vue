<script setup>
import { ref, onMounted,onUnmounted } from 'vue';
const isVisible=ref(false);
const handleScroll= ()=>{
    isVisible.value =window.scrollY >300; 
}

const scrollToTop=()=>{
    window.scrollTo({top:0,behavior :'smooth'})
}
onMounted(()=>{
    window.addEventListener('scroll',handleScroll)
});

onUnmounted(()=>{
    window.removeEventListener('scroll',handleScroll);  
}
)

</script>

<template>
<button v-if="isVisible" @click="scrollToTop" class="fixed bottom-3 right-3 xs:bottom-4 xs:right-4 sm:bottom-5 sm:right-5 bg-gradient-to-tr from-primary to-pink-500 text-white
rounded-full w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 flex items-center justify-center text-lg xs:text-xl cursor-pointer transition-all duration-300 hover:scale-110 shadow-lg z-50
" aria-label="Retour en haut">
↑
</button>

</template>
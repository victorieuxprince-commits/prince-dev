<template>
    <header class="flex justify-between items-center p-3 xs:p-4 sm:p-5 md:p-6 bg-opacity-50 relative z-20">
        <div class="text-white text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold truncate max-w-[60%] md:max-w-none">BONGO PRINCE</div>
        <!-- Mobile Toggle  button-->
        <div class="md:hidden z-30">
            <button type="button" class="focus:outline-none transition-transform duration-200 p-1" @click="isMenuOpen = !isMenuOpen">
                <!-- Images menu avec protection totale -->
                <span v-if="isMenuOpen" class="block overflow-hidden max-w-full">
                    <img src="https://img.icons8.com/ios-filled/100/ffffff/delete-sign.png" alt="close" 
                        class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 max-w-full max-h-full h-auto w-auto object-contain">
                </span>
                <span v-else class="block overflow-hidden max-w-full">
                    <img src="https://img.icons8.com/ios-filled/100/ffffff/menu--v6.png" alt="menu" 
                        class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 max-w-full max-h-full h-auto w-auto object-contain">
                </span>  
            </button>
        </div>
        <!-- NavBar Link -->
        <nav
            :class="['fixed inset-0 z-20 flex flex-col items-center justify-center bg-[#e6a119] md:relative md:bg-transparent md:flex md:justify-end md:flex-row transition-all duration-300', isMenuOpen ? 'block opacity-100' : 'hidden opacity-0 md:opacity-100']">
            <ul class="flex flex-col items-center space-y-4 xs:space-y-5 sm:space-y-6 md:flex-row md:space-x-4 lg:space-x-6 md:space-y-0">
                <li v-for="item in Menu" :key="item.name">
                    <a :href="item.href"
                        class="block text-white transition hover:text-primary ease-linear text-lg xs:text-xl sm:text-2xl md:text-base lg:text-lg font-medium"
                        @click.prevent="scrollToSection(item.href)">{{ item.name }}</a>
                </li>
            </ul>
        </nav>
    </header>

</template>

<script setup>
import { ref } from 'vue';
const Menu = ([
    { name: 'Services', href: '#services' },
    { name: 'A propos', href: '#about' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Témoignages', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
])
const isMenuOpen = ref(false)
const scrollToSection = (href) => {
    isMenuOpen.value = false;
    const target = href && href.startsWith('#') ? href : `#${href}`;
    // Attendre un peu pour que les composants soient chargés
    setTimeout(() => {
        const section = document.querySelector(target);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            // Si la section n'est pas trouvée, essayer après un délai plus long
            setTimeout(() => {
                const sectionRetry = document.querySelector(target);
                if (sectionRetry) {
                    sectionRetry.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 500);
        }
    }, 100);
}
</script>
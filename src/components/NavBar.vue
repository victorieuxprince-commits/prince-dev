<template>
    <header class="flex justify-between items-center p-4 sm:p-6 bg-opacity-50 relative z-20">
        <div class="text-white text-xl sm:text-2xl md:text-3xl font-bold">BONGO PRINCE</div>
        <!-- Mobile Toggle  button-->
        <div class="md:hidden z-30">
            <button type="button" class="focus:outline-none transition-transform duration-200" @click="isMenuOpen = !isMenuOpen">
                <span v-if="isMenuOpen" class="text-5xl">
                    <img src="https://img.icons8.com/ios-filled/100/ffffff/delete-sign.png" alt="close" width="40"
                        height="40" class="sm:w-12 sm:h-12">
                </span>
                <span v-else class="text-5xl">
                    <img src="https://img.icons8.com/ios-filled/100/ffffff/menu--v6.png" alt="menu" width="40"
                        height="40" class="sm:w-12 sm:h-12">
                </span>  
            </button>
        </div>
        <!-- NavBar Link -->
        <nav
            :class="['fixed inset-0 z-20 flex flex-col items-center justify-center bg-[#e6a119] md:relative md:bg-transparent md:flex md:justify-end md:flex-row', isMenuOpen ? 'block' : 'hidden']">
            <ul class="flex flex-col items-center space-y-6 md:flex-row md:space-x-6 md:space-y-0">
                <li v-for="item in Menu" :key="item.name">
                    <a :href="item.href"
                        class="block text-white transition hover:text-primary ease-linear text-xl sm:text-2xl md:text-lg font-medium"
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
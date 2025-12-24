<script setup>
const year = new Date().getFullYear()
const quickLinks = [
{ label: 'Services', href: '#services' },
{ label: 'A propos', href: '#about' },
{ label: 'Compétences', href: '#skills' },
{ label: 'Témoignages', href: '#testimonials' },
{ label: 'Contact', href: '#contact' },
]
</script>

<template>
<footer class="mt-10 sm:mt-16 md:mt-20 border z-10 border-t-[#33353F] border-l-transparent border-r-transparent text-white">
<div class="max-w-screen-xl mx-auto px-3 xs:px-4 sm:px-6 py-6 sm:py-8 md:py-12">
<div class="grid gap-6 sm:gap-8 md:gap-10 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4">
<div class="col-span-2 sm:col-span-1">
<div class="text-white text-xl xs:text-2xl sm:text-3xl font-bold">PRINCE BONGO</div>
<p class="text-slate-400 mt-2 sm:mt-4 leading-relaxed text-xs xs:text-sm sm:text-base">Développeur Fullstack créant des expériences web modernes et performantes.</p>
</div>
<div>
<h3 class="text-xs sm:text-sm font-semibold tracking-wider text-slate-300 uppercase">Liens rapides</h3>
<ul class="mt-2 sm:mt-4 space-y-1.5 sm:space-y-3">
<li v-for="link in quickLinks" :key="link.label">
<a :href="link.href" class="text-slate-400 hover:text-white transition-colors text-xs xs:text-sm sm:text-base">{{ link.label }}</a>
</li>
</ul>
</div>
<div>
<h3 class="text-xs sm:text-sm font-semibold tracking-wider text-slate-300 uppercase">Contact</h3>
<ul class="mt-2 sm:mt-4 space-y-1.5 sm:space-y-3 text-slate-400 text-xs xs:text-sm sm:text-base">
<li class="break-all">
<a href="mailto:victorieuxprince@gmail.com" class="hover:text-white transition-colors">victorieuxprince@gmail.com</a>
</li>
<li>Abomey-Calavi, Bénin</li>
<li>
<a href="tel:+2290166863366" class="hover:text-white transition-colors">+229 01 66 86 33 66</a>
</li>
</ul>
</div>
<div>
<h3 class="text-xs sm:text-sm font-semibold tracking-wider text-slate-300 uppercase">Suivez-moi</h3>
<div class="mt-2 sm:mt-4 flex items-center gap-3 sm:gap-4">
<a href="https://www.facebook.com/share/1DF73d1JQv/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="text-slate-400 hover:text-white transition-colors">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 sm:w-6 sm:h-6"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.35C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.893-4.788 4.66-4.788 1.325 0 2.463.099 2.794.143v3.24h-1.918c-1.504 0-1.796.715-1.796 1.764v2.309h3.59l-.467 3.626h-3.123V24h6.126C23.407 24 24 23.407 24 22.675V1.325C24 .593 23.407 0 22.675 0z"/></svg>
</a>
<a href="#" aria-label="LinkedIn" class="text-slate-400 hover:text-white transition-colors">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 sm:w-6 sm:h-6"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.036-1.852-3.036-1.853 0-2.136 1.447-2.136 2.943v5.662H9.352V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.369-1.85 3.604 0 4.268 2.372 4.268 5.456v6.285ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM3.56 20.452h3.554V9H3.56v11.452Z"/></svg>
</a>
<a href="#" aria-label="Twitter" class="text-slate-400 hover:text-white transition-colors">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 sm:w-6 sm:h-6"><path d="M19.633 7.997c.013.18.013.36.013.541 0 5.51-4.193 11.859-11.858 11.859-2.356 0-4.547-.689-6.392-1.868.33.038.648.051.991.051a8.38 8.38 0 0 0 5.193-1.786 4.186 4.186 0 0 1-3.907-2.9c.256.038.512.064.781.064.371 0 .744-.051 1.09-.141A4.178 4.178 0 0 1 2.78 9.692v-.051c.56.307 1.204.496 1.889.522A4.172 4.172 0 0 1 2.852 7.3c0-.77.205-1.476.563-2.093a11.87 11.87 0 0 0 8.616 4.37 4.711 4.711 0 0 1-.103-.958 4.176 4.176 0 0 1 7.224-2.853 8.257 8.257 0 0 0 2.651-1.011 4.193 4.193 0 0 1-1.835 2.305 8.34 8.34 0 0 0 2.404-.648 8.973 8.973 0 0 1-2.141 2.26Z"/></svg>
</a>
</div>
</div>
</div>
<div class="mt-6 sm:mt-8 md:mt-10 pt-4 sm:pt-6 md:pt-8 border-t border-[#33353F] flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
<p class="text-slate-500 text-xs xs:text-sm sm:text-base text-center">© {{ year }} PRINCE BONGO - Tous droits réservés</p>
</div>
</div>
</footer>

</template>
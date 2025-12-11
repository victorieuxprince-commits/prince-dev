<template>
    <section class="text-white mt-18" id="skills">
        <div class="md:grid md:grid-cols-2 gap-8 items-start py-8 px-4 xl:gap-16 xl:px-16">
            <div class="mt-4 text-left flex flex-col gap-6 w-full">
                <h2 class="text-4xl font-bold text-white text-left mb-4">
                   <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Skills</span>
                </h2>
                <div class="mt-8" v-for="skill in skills" :key="skill.id">
                    <div class="flex items-end justify-between" data-aos="fade-right">
                        <h4 class="font-semibold uppercase text-white">{{ skill.name }}</h4>
                        <h3 class="text-2xl font-bold text-white">{{ skill.current }}%</h3>
                    </div>
                    <div class="mt-2 h-3 w-full bg-[#131d30] rounded-full overflow-hidden relative">
                        <div class="liquid-fill h-full rounded-full relative overflow-hidden" :style="{ width: skill.current + '%' }">
                            <div class="absolute inset-0 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full"></div>
                            <div class="liquid-wave absolute top-0 left-0 w-full h-full opacity-30"></div>
                            <div class="liquid-shine absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div data-aos="flip-left">
                <h2 class="text-4xl font-bold text-white text-left mb-8 md:text-center md:mt-0">Mes Compétences</h2>
                <div class="space-y-8 py-8" data-aos="fade-left">
                    <div v-for="element in experiences" :key="element.id" class="flex items-center rounded-xl p-4 bg-[#111a3e] shadow-lg border border-[#1f1641]">
                        <div class="w-1/4">
                            <img src="https://img.icons8.com/ios-filled/100/ffffff/lawyer.png" alt="lawyer">
                        </div>
                        <div class="w-3/4 pl-4">
                            <h3 class="text-2xl font-semibold uppercase text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{{ element.role }}</h3>
                            <p class="text-white">{{ element.company }}</p>
                            <p class="text-white">{{ element.date }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const skills = ref([
   { id: 1, name: 'HTML & CSS', value: 85, current: 0 },
   { id: 2, name: 'Python', value: 70, current: 0 },
   { id: 3, name: 'JavaScript', value: 98, current: 0 },
   { id: 4, name: 'Vue.js', value: 90, current: 0 },
   { id: 5, name: 'Tailwind CSS', value: 88, current: 0 },
   { id: 6, name: 'Node.js', value: 80, current: 0 },
   { id: 7, name: 'MongoDB', value: 75, current: 0 },
   { id: 8, name: 'Marketing Digital & SEO', value: 85, current: 0 },
   { id: 9, name: 'Monétisation TikTok & YouTube', value: 95, current: 0 },
])

let observer 
const startAnimation = () => {
  skills.value.forEach((s) => { s.current = s.value })
}

onMounted(() => {
  const section = document.getElementById('skills')
  if (!section) {
    startAnimation()
    return
  }
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startAnimation()
        if (observer) observer.disconnect()
      }
    })
  }, { threshold: 0.3 })
  observer.observe(section)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})

const experiences = ref([
    { id: 1, role: 'Software Engineer', company: 'Microsoft', date: 'Mar 2023 - Sept 2024' },
    { id: 2, role: 'Frontend Developer', company: 'Spotify', date: 'Mar 2023 - Sept 2024' },
])
</script>

<style scoped>
.liquid-fill {
    transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
    animation: liquidFlow 2s ease-in-out infinite;
}

.liquid-wave {
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    animation: wave 3s ease-in-out infinite;
}

.liquid-shine {
    animation: shine 2s ease-in-out infinite;
}

@keyframes liquidFlow {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-2px);
    }
}

@keyframes wave {
    0% {
        transform: translateX(-100%);
    }
    100% {
        transform: translateX(100%);
    }
}

@keyframes shine {
    0% {
        opacity: 0;
        transform: translateX(-100%);
    }
    50% {
        opacity: 1;
    }
    100% {
        opacity: 0;
        transform: translateX(100%);
    }
}

/* Effet de bulles */
.liquid-fill::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 20%;
    width: 4px;
    height: 4px;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    animation: bubble 2s ease-in-out infinite;
}

.liquid-fill::after {
    content: '';
    position: absolute;
    top: 30%;
    right: 30%;
    width: 2px;
    height: 2px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 50%;
    animation: bubble 2.5s ease-in-out infinite 0.5s;
}

@keyframes bubble {
    0%, 100% {
        transform: translateY(0) scale(0);
        opacity: 0;
    }
    50% {
        transform: translateY(-10px) scale(1);
        opacity: 1;
    }
}
</style>
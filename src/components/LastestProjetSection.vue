<template>
    <section class="text-white mt-20 overflow-hidden w-full" id="projets">
      <div class="px-4 xl:pl-16 w-full max-w-full overflow-hidden">
        <div class="mb-4 md:flex md:justify-between xl:pr-16 flex-wrap gap-4">
          <h2 class="text-2xl xs:text-3xl sm:text-4xl font-bold text-white break-words">My Latest Projects</h2>
          
          <div class="flex space-x-4 mb-4 mt-5 md:mt-10 flex-wrap">
            <button 
              class="hover:text-primary" 
              v-for="category in ['all', 'web development', 'Mobile App']"
              :key="category" 
              @click="() => selectedCategory = category"
            >
              {{ category }}
            </button>
          </div>
        </div>
  
        <ul class="px-4 sm:py-16 xl:pr-16 grid grid-cols-1 gap-6 pt-10 sm:grid-cols-2 md:gap-10 md:pt-12 lg:grid-cols-3 w-full max-w-full overflow-hidden"
            data-aos="fade-right">
          
          <li v-for="project in filteredProjects" :key="project.id" class="w-full max-w-full overflow-hidden">
            <!-- Conteneur image avec PROTECTION TOTALE contre débordement -->
            <div class="h-52 sm:h-64 md:h-80 lg:h-96 w-full max-w-full rounded-t-xl relative group overflow-hidden"
                 :style="{ backgroundImage: 'url(' + project.image + ')', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }">
              
              <div class="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0
                          hidden group-hover:flex group-hover:bg-opacity-80 transition-all duration-500">
                
                <a class="h-14 w-14 mr-2 border-2 relative rounded-full border-[#AD678E] hover:border-white group/link"
                   :href="project.webURL">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                       viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                       data-slot="icon"
                       class="h-10 w-10 text-[#AD87BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                          d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5">
                    </path>
                  </svg>
                </a>
                
                <a class="h-14 w-14 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
                   :href="project.gitURL">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                       viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                       data-slot="icon"
                       class="h-10 w-10 text-[#AD87BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639.03.03 0 0 1 .639-.423 7.51 7.51 0 0 1 4.5 12 4.5c4.638 0 8.573-3.007 9.963-7.178">
                    </path>
                    <path stroke-linecap="round" stroke-linejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0">
                    </path>
                  </svg>
                </a>
              </div>
            </div>
            
            <div class="text-white rounded-b-xl mt-3 bg-[#111a3e] shadow-lg border border-[#1f1641] py-6 px-4 w-full max-w-full overflow-hidden">
              <div class="text-lg font-semibold uppercase lg:text-xl break-words w-full">{{ project.title }}</div>
              <p class="text-[#AD87BE] break-words w-full">{{ project.description }}</p>
              
              <div class="flex flex-wrap p-2.5 gap-2">
                <div v-for="technology in project.technologies" 
                     :key="technology" 
                     class="text-center rounded-3xl bg-[#111827] px-3 py-1 flex-shrink-0"
                     style="box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1); border: 1px solid #111827; backdrop-filter: blur(9px); -webkit-backdrop-filter: blur(9px);">
                  <p class="px-1 py-2 text-sm break-words whitespace-nowrap">{{ technology }}</p>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  
  const projects = ref([
    {
      id: 1,
      category: 'web development',
      image: 'src/assets/project.png',
      title: 'Project 1',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['Vue.js 3', 'Vuex', 'Express'],
      gitURL: '',
      webURL: ''
    },
    {
      id: 2,
      category: 'Mobile App',
      image: 'src/assets/mobile.jpg',
      title: 'Project 2',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['React Native', 'Firebase', 'Redux'],
      gitURL: '',
      webURL: ''
    },
    {
      id: 3,
      category: 'web development',
      image: 'src/assets/project.png',
      title: 'Project 3',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['Vue.js 3', 'Vuex', 'Express'],
      gitURL: '',
      webURL: ''
    },
    {
      id: 4,
      category: 'Mobile App',
      image: 'src/assets/project.png',
      title: 'Project 4',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['Flutter', 'Dart', 'Firebase'],
      gitURL: '',
      webURL: ''
    },
    {
      id: 5,
      category: 'Mobile App',
      image: 'src/assets/project.png',
      title: 'Project 5',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['React Native', 'TypeScript', 'MongoDB'],
      gitURL: '',
      webURL: ''
    },
    {
      id: 6,
      category: 'Mobile App',
      image: 'src/assets/project.png',
      title: 'Project 6',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic tenetur quasi ipsam labore sapiente, accusamus necessitatibus.",
      technologies: ['Ionic', 'Angular', 'SQLite'],
      gitURL: '',
      webURL: ''
    }
  ]);
  
  const selectedCategory = ref('all');
  
  const filteredProjects = computed(() => {
    if (selectedCategory.value === 'all') {
      return projects.value;
    }
    return projects.value.filter(project => 
      project.category.toLowerCase() === selectedCategory.value.toLowerCase()
    );
  });
  </script>
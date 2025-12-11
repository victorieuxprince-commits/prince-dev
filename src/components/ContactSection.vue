<template>
    <section class="text-white mt-20" id="contact">
      <h2 class="text-4xl font-bold text-white text-left mb-4 px-4 xl:pl-16">Contactez-Moi</h2>
      
      <div class="grid md:grid-cols-2 gap-4 relative px-4 xl:px-16 mt-8" data-aos="zoom-in-up">
        <div>
          <p class="text-[#adb7be]">
           <span><strong></strong></span>
          </p>
          
          <div class="col-lg-4 col-md-4 mb-lg-0 mt-5">
            <div class="flex mb-10 items-center">
              <div class="w-12 h-12 bg-[#111a3e] rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-[#AD87BE]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-semibold">Email</h3>
                <p class="text-[#AD87BE]">victorieuxprince@gmail.com</p>
              </div>
            </div>
            
            <div class="flex mb-10 items-center">
              <div class="w-12 h-12 bg-[#111a3e] rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-[#AD87BE]" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-semibold">Benin</h3>
                <p class="text-[#AD87BE]">Abomey-calavi,Benin</p>
              </div>
            </div>
            
            <div class="flex mb-10 items-center">
              <div class="w-12 h-12 bg-[#111a3e] rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-[#AD87BE]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                </svg>
              </div>
              <div>
                <h3 class="text-white font-semibold">Phone</h3>
                <p class="text-[#AD87BE]">+229 01 66 86 33 66 </p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="relative">
          <div style="background: #111a3e; width: 100%; height: 100%; border-radius: 20px; overflow: hidden; border: 1px solid #111a3e; backdrop-filter: blur(9px); -webkit-backdrop-filter: blur(9px);">
            <form 
              class="flex flex-col p-6" 
              data-aos="zoom-in-up"
              @submit="handleSubmit"
              :action="formspreeEndpoint"
              method="POST"
            >
              <div v-if="submitStatus === 'success'" class="mb-4 p-4 bg-green-500/20 border border-green-500 rounded-lg">
                <p class="text-green-400 text-sm font-medium">✓ Message envoyé avec succès ! Je vous répondrai bientôt.</p>
              </div>
              
              <div v-if="submitStatus === 'error'" class="mb-4 p-4 bg-red-500/20 border border-red-500 rounded-lg">
                <p class="text-red-400 text-sm font-medium">✗ Erreur lors de l'envoi. Veuillez réessayer ou me contacter directement par email.</p>
              </div>
              
              <div class="mb-6">
                <label for="email" class="text-white block mb-2 text-sm font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="formData.email"
                  class="bg-[#111827] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 border border-gray-600 focus:border-[#AD87BE] focus:outline-none"
                  placeholder="votre.email@exemple.com" 
                  name="email"
                  required
                >
                <input type="hidden" name="_replyto" :value="formData.email">
              </div>
              
              <div class="mb-6">
                <label for="subject" class="text-white block mb-2 text-sm font-medium">Objet</label>
                <input 
                  type="text" 
                  id="subject" 
                  v-model="formData.subject"
                  class="bg-[#111827] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 border border-gray-600 focus:border-[#f3e84f] focus:outline-none"
                  placeholder="Objet de votre message" 
                  name="subject"
                  required
                >
              </div>
              
              <div class="mb-6">
                <label for="message" class="text-white block mb-2 text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  rows="4"
                  v-model="formData.message"
                  class="bg-[#111827] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 border border-gray-600 focus:border-[#AD87BE] focus:outline-none resize-none"
                  placeholder="Laissez un message à Prince...." 
                  name="message"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit"
                :disabled="isSubmitting || submitStatus === 'success'"
                class="z-10 w-full px-6 md:px-7 py-3 rounded-full flex justify-center items-center text-white bg-gradient-to-r from-[#eda407] to-[#f37208] hover:from-[#f7cf07] hover:to-[#AD87BE] transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="isSubmitting" class="flex items-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Envoi en cours...
                </span>
                <span v-else-if="submitStatus === 'success'">Message envoyé ✓</span>
                <span v-else>Envoyer</span>
              </button>
            </form>
          </div>
          
          <div class="bg-gradient-to-tr opacity-25 from-[#570cac] to-[#AD87BE] blur-2xl h-20 w-80 z-0 absolute -top-1/2 -left-4 transform -translate-x-1/2"></div>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  // ⚠️ IMPORTANT: Remplacez cette URL par votre endpoint Formspree
  // Pour obtenir votre endpoint:
  // 1. Allez sur https://formspree.io
  // 2. Créez un compte gratuit
  // 3. Créez un nouveau formulaire
  // 4. Configurez l'email de destination: victorieuxprince@gmail.com
  // 5. Copiez l'endpoint fourni (format: https://formspree.io/f/YOUR_FORM_ID)
  // 6. Remplacez la valeur ci-dessous
  const formspreeEndpoint = ref('https://formspree.io/f/YOUR_FORM_ID');
  
  const formData = ref({
    email: '',
    subject: '',
    message: ''
  });
  
  const isSubmitting = ref(false);
  const submitStatus = ref(null); // 'success', 'error', ou null
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Vérifier si l'endpoint Formspree est configuré
    if (formspreeEndpoint.value.includes('YOUR_FORM_ID')) {
      submitStatus.value = 'error';
      alert('⚠️ Veuillez configurer votre endpoint Formspree dans le fichier ContactSection.vue');
      return;
    }
    
    isSubmitting.value = true;
    submitStatus.value = null;
    
    try {
      const form = event.target;
      const formDataToSend = new FormData(form);
      
      const response = await fetch(formspreeEndpoint.value, {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        submitStatus.value = 'success';
        // Réinitialiser le formulaire
        formData.value = {
          email: '',
          subject: '',
          message: ''
        };
        // Réinitialiser le statut après 5 secondes
        setTimeout(() => {
          submitStatus.value = null;
        }, 5000);
      } else {
        const data = await response.json();
        if (data.errors) {
          console.error('Erreurs Formspree:', data.errors);
        }
        submitStatus.value = 'error';
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      submitStatus.value = 'error';
    } finally {
      isSubmitting.value = false;
    }
  };
  
  const contact = ref([
    { name: 'Contact', href: '#contact' },
  ]);
  </script>
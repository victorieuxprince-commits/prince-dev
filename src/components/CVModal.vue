<template>
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-2 xs:p-3 sm:p-4" @click="closeModal">
        <div class="bg-white rounded-lg shadow-2xl max-w-4xl w-full mx-0 xs:mx-2 sm:mx-4 max-h-[95vh] sm:max-h-[90vh] overflow-hidden" @click.stop>
            <!-- Header -->
            <div class="flex justify-between items-center p-2.5 xs:p-3 sm:p-4 border-b bg-gradient-to-r from-[#3700b8] to-[#f59e0b]">
                <h2 class="text-base xs:text-lg sm:text-xl font-bold text-white">Mon CV</h2>
                <button @click="closeModal" class="text-white hover:text-gray-300 text-xl xs:text-2xl p-1">&times;</button>
            </div>
            
            <!-- CV Content -->
            <div class="overflow-y-auto max-h-[calc(95vh-120px)] sm:max-h-[calc(90vh-60px)]">
                <div class="p-3 xs:p-4 sm:p-5 md:p-6">
                    <!-- En-tête -->
                    <div class="flex flex-col xs:flex-row items-center xs:items-start mb-4 sm:mb-6 md:mb-8 pb-4 sm:pb-6 border-b-2 border-[#3700b8]">
                        <!-- Photo CV avec protection totale contre débordement -->
                        <div class="relative mb-3 xs:mb-0 xs:mr-3 sm:mr-4 md:mr-6 flex-shrink-0 overflow-hidden max-w-full">
                            <div class="p-[2px] xs:p-[3px] sm:p-[4px] rounded-full bg-gradient-to-tr from-[#3700b8] to-[#f59e0b] shadow-lg hover:shadow-xl transition-shadow duration-300 w-20 h-20 xs:w-24 xs:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 aspect-square overflow-hidden max-w-full">
                                <img 
                                    :src="heroPhoto" 
                                    alt="Prince BONGO" 
                                    class="w-full h-full max-w-full max-h-full rounded-full object-cover object-top border-2 xs:border-[3px] sm:border-4 border-white transition-transform duration-300 hover:scale-105 aspect-square"
                                >
                            </div>
                        </div>
                        <div class="text-center xs:text-left flex-1 min-w-0">
                            <h1 class="text-xl xs:text-2xl sm:text-2xl md:text-3xl font-bold text-[#3700b8] mb-1 sm:mb-2">Prince BONGO</h1>
                            <p class="text-sm sm:text-base md:text-lg text-gray-600 mb-2 sm:mb-3">Développeur Fullstack & Entrepreneur Digital</p>
                            <div class="grid grid-cols-1 xs:grid-cols-2 gap-1 xs:gap-2 text-xs sm:text-sm text-gray-600">
                                <div class="truncate">📧 victorieuxprince@gmail.com</div>
                                <div>📱 +229 01 66 86 33 66</div>
                                <div>🌐 LinkedIn: /in/prince-bongo</div>
                                <div>📍 Cotonou, Bénin</div>
                            </div>
                        </div>
                    </div>

                    <!-- À propos -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">À propos</h2>
                        <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#3700b8]">
                            <p class="text-gray-700 leading-relaxed text-xs xs:text-sm sm:text-base">
                                Développeur web passionné et entrepreneur digital, je crée des solutions numériques innovantes 
                                tout en maîtrisant la monétisation des réseaux sociaux (TikTok, YouTube) et l'automatisation de business en ligne. 
                                Formé en développement web (JavaScript, Vue.js) et en marketing digital à Afri01Digital Système, 
                                je combine compétences techniques, esprit entrepreneurial et leadership pour mener des projets digitaux à fort impact.
                            </p>
                        </div>
                        
                        <!-- Stats -->
                        <div class="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 mt-3 sm:mt-4 md:mt-6">
                            <div class="bg-[#3700b8] text-white p-2 xs:p-3 sm:p-4 rounded-lg text-center">
                                <div class="text-lg xs:text-xl sm:text-2xl font-bold">12</div>
                                <div class="text-[10px] xs:text-xs sm:text-sm">Clients satisfaits</div>
                            </div>
                            <div class="bg-[#3700b8] text-white p-2 xs:p-3 sm:p-4 rounded-lg text-center">
                                <div class="text-lg xs:text-xl sm:text-2xl font-bold">15</div>
                                <div class="text-[10px] xs:text-xs sm:text-sm">Projets réalisés</div>
                            </div>
                            <div class="bg-[#3700b8] text-white p-2 xs:p-3 sm:p-4 rounded-lg text-center">
                                <div class="text-lg xs:text-xl sm:text-2xl font-bold">5</div>
                                <div class="text-[10px] xs:text-xs sm:text-sm">Années d'exp</div>
                            </div>
                        </div>
                    </div>

                    <!-- Expérience -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">Expérience Professionnelle</h2>
                        
                        <div class="space-y-2 xs:space-y-3 sm:space-y-4">
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#3700b8]">
                                <h3 class="text-sm xs:text-base sm:text-lg font-bold text-[#3700b8]">Développeur Fullstack</h3>
                                <p class="font-semibold text-gray-600 text-xs xs:text-sm sm:text-base">Freelance</p>
                                <p class="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">2022 - Présent</p>
                                <ul class="list-disc list-inside text-gray-700 space-y-0.5 sm:space-y-1 text-xs sm:text-sm">
                                    <li>Développement d'applications web modernes avec Vue.js et Node.js</li>
                                    <li>Création de sites e-commerce et portfolios professionnels</li>
                                    <li>Optimisation SEO et marketing digital</li>
                                    <li>Monétisation de contenu sur TikTok et YouTube</li>
                                </ul>
                            </div>
                            
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#3700b8]">
                                <h3 class="text-sm xs:text-base sm:text-lg font-bold text-[#3700b8]">Spécialiste Marketing Digital</h3>
                                <p class="font-semibold text-gray-600 text-xs xs:text-sm sm:text-base">Afri01Digital Système</p>
                                <p class="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">2021 - 2022</p>
                                <ul class="list-disc list-inside text-gray-700 space-y-0.5 sm:space-y-1 text-xs sm:text-sm">
                                    <li>Formation en marketing digital et SEO</li>
                                    <li>Développement de stratégies de monétisation</li>
                                    <li>Automatisation de processus business</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Formation -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">Formation</h2>
                        
                        <div class="space-y-2 xs:space-y-3 sm:space-y-4">
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#3700b8]">
                                <h3 class="text-sm xs:text-base sm:text-lg font-bold text-[#3700b8]">Mathématiques et Informatique</h3>
                                <p class="font-semibold text-gray-600 text-xs xs:text-sm sm:text-base">Université d'Abomey-Calavi</p>
                                <p class="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">En cours</p>
                                <p class="text-gray-700 text-xs sm:text-sm">Renforcement des compétences en programmation, analyse de données et résolution de problèmes complexes</p>
                            </div>
                            
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#3700b8]">
                                <h3 class="text-sm xs:text-base sm:text-lg font-bold text-[#3700b8]">Développement Web & Marketing Digital</h3>
                                <p class="font-semibold text-gray-600 text-xs xs:text-sm sm:text-base">Afri01Digital Système</p>
                                <p class="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">2021 - 2022</p>
                                <p class="text-gray-700 text-xs sm:text-sm">Formation complète en JavaScript, Vue.js, SEO et stratégies de monétisation</p>
                            </div>
                        </div>
                    </div>

                    <!-- Compétences -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">Compétences Techniques</h2>
                        
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 xs:gap-3 sm:gap-4">
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#f59e0b]">
                                <h4 class="font-bold text-[#3700b8] mb-1 sm:mb-2 text-sm sm:text-base">Frontend</h4>
                                <ul class="space-y-0.5 sm:space-y-1 text-gray-700 text-xs sm:text-sm">
                                    <li>HTML & CSS (85%)</li>
                                    <li>JavaScript (98%)</li>
                                    <li>Vue.js (90%)</li>
                                    <li>Tailwind CSS (88%)</li>
                                </ul>
                            </div>
                            
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#f59e0b]">
                                <h4 class="font-bold text-[#3700b8] mb-1 sm:mb-2 text-sm sm:text-base">Backend</h4>
                                <ul class="space-y-0.5 sm:space-y-1 text-gray-700 text-xs sm:text-sm">
                                    <li>Node.js (80%)</li>
                                    <li>Python (70%)</li>
                                    <li>MongoDB (75%)</li>
                                    <li>API REST</li>
                                </ul>
                            </div>
                            
                            <div class="bg-gray-50 p-2.5 xs:p-3 sm:p-4 rounded-lg border-l-4 border-[#f59e0b] sm:col-span-2 md:col-span-1">
                                <h4 class="font-bold text-[#3700b8] mb-1 sm:mb-2 text-sm sm:text-base">Marketing Digital</h4>
                                <ul class="space-y-0.5 sm:space-y-1 text-gray-700 text-xs sm:text-sm">
                                    <li>SEO (85%)</li>
                                    <li>Monétisation TikTok (95%)</li>
                                    <li>Monétisation YouTube (95%)</li>
                                    <li>Automatisation Business</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <!-- Langues -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">Langues</h2>
                        <ul class="space-y-1 sm:space-y-2 text-gray-700 text-xs sm:text-sm md:text-base">
                            <li><strong>Français :</strong> Langue nationale</li>
                            <li><strong>Anglais :</strong> Niveau avancé</li>
                            <li><strong>Fon :</strong> Langue locale</li>
                        </ul>
                    </div>

                    <!-- Centres d'intérêt -->
                    <div class="mb-4 sm:mb-6 md:mb-8">
                        <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#3700b8] mb-2 sm:mb-3 md:mb-4 border-b-2 border-[#f59e0b] pb-1 sm:pb-2">Centres d'Intérêt</h2>
                        <ul class="space-y-0.5 sm:space-y-1 text-gray-700 text-xs sm:text-sm md:text-base">
                            <li>Entrepreneuriat digital</li>
                            <li>Création de contenu vidéo</li>
                            <li>Art oratoire et leadership</li>
                            <li>Innovation technologique</li>
                            <li>Mentorat de jeunes développeurs</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- Footer avec boutons -->
            <div class="flex flex-col xs:flex-row justify-between items-center gap-2 xs:gap-3 p-2.5 xs:p-3 sm:p-4 border-t bg-gray-50">
                <div class="flex flex-col xs:flex-row gap-2 xs:gap-3 w-full xs:w-auto">
                    <button @click="downloadCV" class="bg-[#3700b8] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-[#2a0080] transition-colors text-xs sm:text-sm whitespace-nowrap">
                        📥 Télécharger PDF
                    </button>
                    <button @click="showEmailModal = true" class="bg-[#f59e0b] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-[#d97706] transition-colors text-xs sm:text-sm whitespace-nowrap">
                        📧 Envoyer par Email
                    </button>
                </div>
                <button @click="closeModal" class="bg-gray-500 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-lg hover:bg-gray-600 transition-colors text-sm w-full xs:w-auto">
                    Fermer
                </button>
            </div>
        </div>
    </div>

    <!-- Modal pour l'envoi par email -->
    <div v-if="showEmailModal" class="fixed inset-0 z-60 flex items-center justify-center bg-black bg-opacity-75 p-2 xs:p-3 sm:p-4" @click="showEmailModal = false">
        <div class="bg-white rounded-lg shadow-2xl max-w-md w-full mx-0 xs:mx-2 sm:mx-4 max-h-[95vh] overflow-y-auto" @click.stop>
            <!-- Header -->
            <div class="flex justify-between items-center p-2.5 xs:p-3 sm:p-4 border-b bg-gradient-to-r from-[#f59e0b] to-[#3700b8]">
                <h3 class="text-sm xs:text-base sm:text-lg font-bold text-white">Envoyer le CV par Email</h3>
                <button @click="showEmailModal = false" class="text-white hover:text-gray-300 text-lg xs:text-xl p-1">&times;</button>
            </div>
            
            <!-- Contenu -->
            <div class="p-3 xs:p-4 sm:p-5 md:p-6">
                <p class="text-gray-600 mb-3 sm:mb-4 text-xs xs:text-sm sm:text-base">Choisissez comment vous souhaitez recevoir le CV :</p>
                
                <!-- Options d'envoi -->
                <div class="space-y-2 xs:space-y-3">
                    <!-- Option 1: Saisir email -->
                    <div class="border rounded-lg p-2.5 xs:p-3 sm:p-4 hover:bg-gray-50 cursor-pointer" @click="showEmailInput = true">
                        <div class="flex items-center">
                            <div class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-[#3700b8] rounded-full flex items-center justify-center text-white mr-2 xs:mr-3 text-sm xs:text-base flex-shrink-0">
                                📧
                            </div>
                            <div class="min-w-0">
                                <h4 class="font-semibold text-gray-800 text-xs xs:text-sm sm:text-base">Saisir mon adresse email</h4>
                                <p class="text-[10px] xs:text-xs sm:text-sm text-gray-600">Je vais vous envoyer le CV par email</p>
                            </div>
                        </div>
                    </div>

                    <!-- Option 2: Gmail -->
                    <div class="border rounded-lg p-2.5 xs:p-3 sm:p-4 hover:bg-gray-50 cursor-pointer" @click="openGmail">
                        <div class="flex items-center">
                            <div class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-red-500 rounded-full flex items-center justify-center text-white mr-2 xs:mr-3 text-sm xs:text-base flex-shrink-0">
                                G
                            </div>
                            <div class="min-w-0">
                                <h4 class="font-semibold text-gray-800 text-xs xs:text-sm sm:text-base">Ouvrir Gmail</h4>
                                <p class="text-[10px] xs:text-xs sm:text-sm text-gray-600">Composer un email avec le CV</p>
                            </div>
                        </div>
                    </div>

                    <!-- Option 3: Outlook -->
                    <div class="border rounded-lg p-2.5 xs:p-3 sm:p-4 hover:bg-gray-50 cursor-pointer" @click="openOutlook">
                        <div class="flex items-center">
                            <div class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-blue-500 rounded-full flex items-center justify-center text-white mr-2 xs:mr-3 text-sm xs:text-base flex-shrink-0">
                                O
                            </div>
                            <div class="min-w-0">
                                <h4 class="font-semibold text-gray-800 text-xs xs:text-sm sm:text-base">Ouvrir Outlook</h4>
                                <p class="text-[10px] xs:text-xs sm:text-sm text-gray-600">Composer un email avec le CV</p>
                            </div>
                        </div>
                    </div>

                    <!-- Option 4: Yahoo Mail -->
                    <div class="border rounded-lg p-2.5 xs:p-3 sm:p-4 hover:bg-gray-50 cursor-pointer" @click="openYahoo">
                        <div class="flex items-center">
                            <div class="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-purple-500 rounded-full flex items-center justify-center text-white mr-2 xs:mr-3 text-sm xs:text-base flex-shrink-0">
                                Y
                            </div>
                            <div class="min-w-0">
                                <h4 class="font-semibold text-gray-800 text-xs xs:text-sm sm:text-base">Ouvrir Yahoo Mail</h4>
                                <p class="text-[10px] xs:text-xs sm:text-sm text-gray-600">Composer un email avec le CV</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Input pour email personnalisé -->
                <div v-if="showEmailInput" class="mt-3 sm:mt-4 p-2.5 xs:p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <label class="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Votre adresse email :</label>
                    <input 
                        v-model="userEmail" 
                        type="email" 
                        placeholder="votre@email.com"
                        class="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3700b8] text-xs sm:text-sm"
                    >
                    <div class="flex gap-2 mt-2 sm:mt-3">
                        <button @click="sendEmail" class="bg-[#3700b8] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-md hover:bg-[#2a0080] transition-colors text-xs sm:text-sm">
                            Envoyer
                        </button>
                        <button @click="showEmailInput = false" class="bg-gray-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-md hover:bg-gray-600 transition-colors text-xs sm:text-sm">
                            Annuler
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import heroPhoto from '@/assets/Prince.jpg'

const props = defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    startEmailFlow: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['close'])

// Variables pour la modal email
const showEmailModal = ref(false)
const showEmailInput = ref(false)
const userEmail = ref('')
const isSending = ref(false)

const closeModal = () => {
    emit('close')
    showEmailModal.value = false
    showEmailInput.value = false
    userEmail.value = ''
}

// Ouvre directement la modale d'email si demandé
watch(
    () => props.isOpen,
    (nowOpen) => {
        if (nowOpen && props.startEmailFlow) {
            showEmailModal.value = true
            showEmailInput.value = true
        }
    }
)

const downloadCV = () => {
    // Télécharger le fichier PDF directement
    const link = document.createElement('a')
    link.href = '/resume.pdf'
    link.download = 'CV_Prince_BONGO_Développeur_Fullstack.pdf'
    link.target = '_blank'
    
    // Ajouter le lien au DOM, cliquer dessus, puis le supprimer
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}

// Fonction pour envoyer par email via le backend
const sendEmail = async () => {
    if (!userEmail.value) {
        alert('Veuillez saisir votre adresse email')
        return
    }

    try {
        isSending.value = true
        const response = await fetch('/api/send-cv', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ toEmail: userEmail.value })
        })

        if (!response.ok) {
            const error = await response.text()
            throw new Error(error || 'Erreur lors de l\'envoi de l\'email')
        }

        alert('CV envoyé avec succès à votre adresse email ✅')
        showEmailModal.value = false
        showEmailInput.value = false
        userEmail.value = ''
    } catch (err) {
        console.error(err)
        alert("Désolé, l'envoi a échoué. Réessayez plus tard.")
    } finally {
        isSending.value = false
    }
}

// Fonction pour ouvrir Gmail
const openGmail = () => {
    const subject = encodeURIComponent('CV de Prince BONGO - Développeur Fullstack')
    const body = encodeURIComponent(`
Bonjour,

Je vous envoie mon CV en pièce jointe.

Cordialement,
Prince BONGO
Développeur Fullstack & Entrepreneur Digital
📧 victorieuxprince@gmail.com
📱 +229 01 66 86 33 66
🌐 LinkedIn: /in/prince-bongo
📍 Cotonou, Bénin
    `)
    
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=&su=${subject}&body=${body}`
    window.open(gmailLink, '_blank')
    showEmailModal.value = false
}

// Fonction pour ouvrir Outlook
const openOutlook = () => {
    const subject = encodeURIComponent('CV de Prince BONGO - Développeur Fullstack')
    const body = encodeURIComponent(`
Bonjour,

Je vous envoie mon CV en pièce jointe.

Cordialement,
Prince BONGO
Développeur Fullstack & Entrepreneur Digital
📧 victorieuxprince@gmail.com
📱 +229 01 66 86 33 66
🌐 LinkedIn: /in/prince-bongo
📍 Cotonou, Bénin
    `)
    
    const outlookLink = `https://outlook.live.com/mail/0/deeplink/compose?subject=${subject}&body=${body}`
    window.open(outlookLink, '_blank')
    showEmailModal.value = false
}

// Fonction pour ouvrir Yahoo Mail
const openYahoo = () => {
    const subject = encodeURIComponent('CV de Prince BONGO - Développeur Fullstack')
    const body = encodeURIComponent(`
Bonjour,

Je vous envoie mon CV en pièce jointe.

Cordialement,
Prince BONGO
Développeur Fullstack & Entrepreneur Digital
📧 victorieuxprince@gmail.com
📱 +229 01 66 86 33 66
🌐 LinkedIn: /in/prince-bongo
📍 Cotonou, Bénin
    `)
    
    const yahooLink = `https://compose.mail.yahoo.com/?subject=${subject}&body=${body}`
    window.open(yahooLink, '_blank')
    showEmailModal.value = false
}
</script>

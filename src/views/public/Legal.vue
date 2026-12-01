<template>
  <div class="legal-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 800px;">
        <v-card class="pa-6 pa-sm-10 jays-card mb-8">
          <div class="text-caption font-weight-bold mb-1" style="color: #A85A38; text-transform: uppercase;">
            Legal & Governance
          </div>
          <h1 class="font-serif text-h4 text-forest mb-4">{{ pageTitle }}</h1>

          <div v-if="isPrivacy" class="text-body-1 text-muted" style="color: #4A4D49; line-height: 1.8;">
            <p><strong>JAYS Homestays Privacy Notice</strong></p>
            <p>
              We take the privacy and confidentiality of our hosts, referees, and community members with the highest degree of stewardship and care. This notice outlines how information is collected, processed, and protected under the Kenya Data Protection Act 2019.
            </p>
            <h3 class="font-serif text-h6 text-forest mt-6 mb-2">1. Information We Collect</h3>
            <p>
              When requesting access or applying as a host, we collect your name, phone number, email address, property neighbourhood, and referral details (referee name, contact, relationship, and church affiliation).
            </p>
            <h3 class="font-serif text-h6 text-forest mt-6 mb-2">2. How Information is Used</h3>
            <p>
              Referral details are used strictly for verification and alignment with JAYS Christian hospitality standards. We do not sell, rent, or trade personal data.
            </p>
            <h3 class="font-serif text-h6 text-forest mt-6 mb-2">3. Storage & Security</h3>
            <p>
              Data is stored securely with access restricted to authorized JAYS coordination staff. Compliance certificates and identification documents are held on private, access-controlled storage disks.
            </p>
            <p class="text-caption mt-6 font-italic">
              [Full approved text from client legal counsel to be supplied.]
            </p>
          </div>

          <div v-else class="text-body-1 text-muted" style="color: #4A4D49; line-height: 1.8;">
            <p><strong>JAYS Homestays Platform Terms of Use</strong></p>
            <p>
              Participation in the JAYS Homestays network as a host partner is by referral and invitation only. All host partners agree to uphold biblical hospitality, mutual dignity, guest safety, and statutory compliance with Kenyan regulations.
            </p>
            <h3 class="font-serif text-h6 text-forest mt-6 mb-2">1. Platform Services</h3>
            <p>
              JAYS acts as a platform intermediary connecting vetted Christian homes with vetted guests. JAYS does not operate hotels or stage-manage personal homes.
            </p>
            <h3 class="font-serif text-h6 text-forest mt-6 mb-2">2. Host Partner Commitments</h3>
            <p>
              Host partners commit to maintaining accurate availability calendars, honoring confirmed bookings, and adhering to our health, safety, and hygiene standards.
            </p>
            <p class="text-caption mt-6 font-italic">
              [Full approved text from client legal counsel to be supplied.]
            </p>
          </div>
        </v-card>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="px-4 px-md-8 pb-6 mt-auto">
      <div class="mx-auto" style="max-width: 800px;">
        <div class="footer-bar pa-4 pa-sm-5 rounded-xl d-flex flex-column flex-sm-row align-center justify-space-between ga-3 text-caption text-white">
          <div>JAYS Homestays · More Than a Stay. A Shared Life.</div>
          <div class="d-flex align-center ga-4 opacity-90">
            <router-link to="/privacy" class="text-white">Privacy</router-link>
            <span>·</span>
            <router-link to="/terms" class="text-white">Terms</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PublicHeader from '@/components/PublicHeader.vue'

const route = useRoute()
const isPrivacy = computed(() => route.path === '/privacy')
const pageTitle = computed(() => isPrivacy.value ? 'Privacy Notice' : 'Terms of Use')
</script>

<style scoped>
.footer-bar {
  background-color: var(--color-forest);
}
</style>

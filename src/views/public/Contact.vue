<template>
  <div class="contact-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 1200px;">
        <!-- PAGE HEADER -->
        <div class="text-center mb-8">
          <div class="text-caption font-weight-bold mb-1" style="color: #A85A38; text-transform: uppercase; letter-spacing: 0.5px;">
            Support and enquiries
          </div>
          <h1 class="font-serif text-h3 text-md-h2 text-forest mb-2">Contact the JAYS team</h1>
          <p class="text-body-1 text-muted mx-auto" style="color: #6B6F69; max-width: 600px;">
            Questions about hosting or the JAYS network? We are here to help.
          </p>
        </div>

        <v-row>
          <!-- LEFT COLUMN: CONTACT FORM & OFFICE CARD -->
          <v-col cols="12" md="6" class="d-flex flex-column ga-6">
            <!-- CONTACT FORM CARD -->
            <v-card class="pa-6 pa-sm-8 jays-card">
              <!-- SUCCESS MESSAGE -->
              <div v-if="submitted" class="pa-6 rounded-xl text-center" style="background: #EEF0E8; border: 1px solid #E4DCCD;">
                <v-icon color="primary" size="48" class="mb-3">mdi-check-circle-outline</v-icon>
                <h3 class="font-serif text-h5 text-forest mb-2">Message Sent</h3>
                <p class="text-body-2 text-muted mb-4" style="color: #4A4D49; line-height: 1.6;">
                  Thank you, <strong>{{ form.name }}</strong>. We have received your message and will reply to <strong>{{ form.email }}</strong> within two working days.
                </p>
                <v-btn variant="outlined" color="primary" class="text-none" @click="resetForm">
                  Send another message
                </v-btn>
              </div>

              <form v-else @submit.prevent="handleSubmit">
                <!-- ERROR ALERT -->
                <v-alert
                  v-if="errorMessage"
                  type="error"
                  variant="tonal"
                  color="error"
                  class="mb-4 text-body-2"
                  closable
                  @click:close="errorMessage = ''"
                >
                  {{ errorMessage }}
                </v-alert>

                <!-- HONEYPOT -->
                <input
                  v-model="form.hp_website"
                  type="text"
                  name="hp_website"
                  style="display: none !important;"
                  tabindex="-1"
                  autocomplete="off"
                />

                <div class="labelled-box mb-4">
                  <label class="labelled-box-label">FULL NAME</label>
                  <input
                    v-model="form.name"
                    type="text"
                    class="labelled-box-input"
                    placeholder="e.g. Samuel Mutiso"
                    required
                  />
                </div>

                <div class="labelled-box mb-4">
                  <label class="labelled-box-label">EMAIL ADDRESS</label>
                  <input
                    v-model="form.email"
                    type="email"
                    class="labelled-box-input"
                    placeholder="samuel@example.com"
                    required
                  />
                </div>

                <div class="labelled-box mb-5">
                  <label class="labelled-box-label">YOUR MESSAGE</label>
                  <textarea
                    v-model="form.message"
                    rows="4"
                    class="labelled-box-input"
                    placeholder="How can we help?"
                    style="resize: vertical; min-height: 100px;"
                    required
                  />
                </div>

                <v-btn
                  type="submit"
                  size="large"
                  class="text-none font-weight-bold px-8 text-white mb-3"
                  style="background-color: #A85A38 !important;"
                  :loading="submitting"
                  :disabled="!isFormValid"
                >
                  Send message
                </v-btn>

                <p class="text-caption text-muted mb-0" style="color: #6B6F69;">
                  We reply within two working days by email.
                </p>
              </form>
            </v-card>

            <!-- COORDINATION OFFICE CARD -->
            <v-card class="pa-6 pa-sm-8 jays-card">
              <div class="text-caption font-weight-bold mb-1" style="color: #A85A38; letter-spacing: 0.6px; text-transform: uppercase;">
                Direct contact
              </div>
              <h3 class="font-serif text-h5 text-forest mb-4">JAYS Coordination Office</h3>
              <div class="d-flex flex-column ga-3 text-body-2">
                <div class="d-flex align-center ga-3">
                  <v-icon size="18" color="primary">mdi-email-outline</v-icon>
                  <a href="mailto:info@jayshomely.com" class="text-forest font-weight-bold">
                    info@jayshomely.com
                  </a>
                </div>
                <div class="d-flex align-center ga-3" style="color: #4A4D49;">
                  <v-icon size="18" color="primary">mdi-map-marker-outline</v-icon>
                  <span>Nairobi, Kenya</span>
                </div>
                <div class="d-flex align-center ga-3" style="color: #6B6F69;">
                  <v-icon size="18" color="primary">mdi-clock-outline</v-icon>
                  <span>Monday to Friday, 8am to 5pm EAT</span>
                </div>
              </div>
            </v-card>
          </v-col>

          <!-- RIGHT COLUMN: PORTRAIT PHOTO -->
          <v-col cols="12" md="6">
            <div class="contact-photo-wrap rounded-xl overflow-hidden position-relative" style="background-color: var(--color-sage);">
              <img
                :src="IMAGES.contactTea"
                alt="Hands gently pouring hot tea into traditional cup"
                class="w-100 h-100 object-cover"
                width="800"
                height="1200"
                loading="lazy"
                decoding="async"
              />
            </div>
          </v-col>
        </v-row>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="px-4 px-md-8 pb-6 mt-auto">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="footer-bar pa-4 pa-sm-5 rounded-xl d-flex flex-column flex-sm-row align-center justify-space-between ga-3 text-caption text-center text-sm-left" style="color: #FFFFFF;">
          <div>JAYS Homely · More Than a Stay. A Shared Life.</div>
          <div class="d-flex flex-wrap align-center justify-center ga-2 ga-sm-4" style="opacity: 0.9;">
            <span>info@jayshomely.com</span>
            <span>·</span>
            <router-link to="/privacy" style="color: #FFFFFF !important;">Privacy</router-link>
            <span>·</span>
            <router-link to="/terms" style="color: #FFFFFF !important;">Terms</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import http from '@/api/http'
import PublicHeader from '@/components/PublicHeader.vue'
import IMAGES from '@/config/images'

const form = ref({
  name: '',
  email: '',
  message: '',
  hp_website: '',
})

const submitting = ref(false)
const submitted = ref(false)
const errorMessage = ref('')

const isFormValid = computed(() => {
  return form.value.name.trim() && form.value.email.trim() && form.value.message.trim()
})

async function handleSubmit() {
  if (!isFormValid.value) return
  submitting.value = true
  errorMessage.value = ''

  try {
    await http.post('/contact', form.value)
    submitted.value = true
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Failed to send message. Please try again.'
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  form.value = {
    name: '',
    email: '',
    message: '',
    hp_website: '',
  }
  submitted.value = false
  errorMessage.value = ''
}
</script>

<style scoped>
.object-cover {
  object-fit: cover;
}

.contact-photo-wrap {
  aspect-ratio: 4 / 3;
}

@media (min-width: 960px) {
  .contact-photo-wrap {
    aspect-ratio: auto;
    height: 100%;
    min-height: 520px;
  }
}

.footer-bar {
  background-color: var(--color-forest);
}
</style>

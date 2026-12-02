<template>
  <div class="request-access-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 1200px;">
        <v-row>
          <!-- LEFT COLUMN: REQUEST ACCESS FORM -->
          <v-col cols="12" md="7">
            <v-card class="pa-6 pa-sm-8 jays-card">
              <div class="text-caption font-weight-bold mb-1" style="color: #A85A38; text-transform: uppercase; letter-spacing: 0.5px;">
                By referral and invitation
              </div>
              <h1 class="font-serif text-h4 text-forest mb-2">Request access</h1>
              <p class="text-body-2 text-muted mb-6" style="color: #6B6F69;">
                Tell us a little about you and who referred you. We will be in touch.
              </p>

              <!-- SUCCESS MESSAGE -->
              <div v-if="submitted" class="pa-6 rounded-xl text-center" style="background: #EEF0E8; border: 1px solid #E4DCCD;">
                <v-icon color="primary" size="48" class="mb-3">mdi-check-circle-outline</v-icon>
                <h3 class="font-serif text-h5 text-forest mb-2">Request Received</h3>
                <p class="text-body-2 text-muted mb-4" style="color: #4A4D49; line-height: 1.6;">
                  Thank you, <strong>{{ form.name }}</strong>. We have queued an acknowledgement to <strong>{{ form.email }}</strong>. Our team will contact your referee and review your request.
                </p>
                <v-btn to="/" variant="outlined" color="primary" class="text-none">
                  Return to home
                </v-btn>
              </div>

              <!-- FORM -->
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

                <!-- SECTION: ABOUT YOU -->
                <h3 class="font-serif text-h6 text-forest mb-3">About you</h3>
                <v-row class="mb-2">
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">FULL NAME(S)</label>
                      <input
                        v-model="form.name"
                        type="text"
                        class="labelled-box-input"
                        placeholder="Grace Wanjiku"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">EMAIL</label>
                      <input
                        v-model="form.email"
                        type="email"
                        class="labelled-box-input"
                        placeholder="grace@email.com"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">PHONE / WHATSAPP</label>
                      <input
                        v-model="form.phone"
                        type="tel"
                        class="labelled-box-input"
                        placeholder="+254 7XX XXX XXX"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">CITY / NEIGHBOURHOOD</label>
                      <input
                        v-model="form.city_neighbourhood"
                        type="text"
                        class="labelled-box-input"
                        placeholder="Nakuru · Milimani"
                        required
                      />
                    </div>
                  </v-col>
                </v-row>

                <!-- SECTION: YOUR REFERRAL -->
                <h3 class="font-serif text-h6 text-forest mt-4 mb-3">Your referral</h3>
                <v-row class="mb-2">
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">REFEREE NAME</label>
                      <input
                        v-model="form.referee_name"
                        type="text"
                        class="labelled-box-input"
                        placeholder="Pastor John Kamau"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">RELATIONSHIP</label>
                      <input
                        v-model="form.referee_relationship"
                        type="text"
                        class="labelled-box-input"
                        placeholder="My church pastor"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">REFEREE EMAIL OR PHONE</label>
                      <input
                        v-model="form.referee_contact"
                        type="text"
                        class="labelled-box-input"
                        placeholder="+254 7XX XXX XXX"
                        required
                      />
                    </div>
                  </v-col>
                  <v-col cols="12" sm="6" class="py-2">
                    <div class="labelled-box">
                      <label class="labelled-box-label">YOUR CHURCH</label>
                      <input
                        v-model="form.referee_church"
                        type="text"
                        class="labelled-box-input"
                        placeholder="Name and location"
                      />
                    </div>
                  </v-col>
                </v-row>

                <!-- A LINE ABOUT YOU -->
                <div class="labelled-box mt-2 mb-4">
                  <label class="labelled-box-label">A LINE ABOUT YOU AND YOUR HOME</label>
                  <input
                    v-model="form.line_about_you"
                    type="text"
                    class="labelled-box-input"
                    placeholder="Short and simple"
                  />
                </div>

                <!-- CONSENT CHECKBOX -->
                <div class="d-flex align-start ga-2 mb-6">
                  <input
                    id="consentCheckbox"
                    v-model="form.consent_given"
                    type="checkbox"
                    class="mt-1"
                    required
                  />
                  <label for="consentCheckbox" class="text-caption text-muted cursor-pointer" style="color: #6B6F69; line-height: 1.5;">
                    I agree to the JAYS privacy notice and understand my referee may be contacted.
                  </label>
                </div>

                <!-- SUBMIT BUTTON -->
                <v-btn
                  type="submit"
                  size="large"
                  class="text-none font-weight-bold px-8 text-white"
                  style="background-color: #A85A38 !important;"
                  :loading="submitting"
                  :disabled="!isFormValid"
                >
                  Send request
                </v-btn>
              </form>
            </v-card>
          </v-col>

          <!-- RIGHT COLUMN: WHAT HAPPENS NEXT & PORTRAIT PHOTO -->
          <v-col cols="12" md="5" class="d-flex flex-column ga-6">
            <!-- WHAT HAPPENS NEXT CARD -->
            <v-card class="pa-6 pa-sm-8 jays-card">
              <h3 class="font-serif text-h5 text-forest mb-4">What happens next</h3>
              <ol class="text-body-2 ps-4 mb-0 ga-3 d-flex flex-column" style="color: #4A4D49; line-height: 1.6;">
                <li>We contact your referee.</li>
                <li>Our team reviews your request.</li>
                <li>If suitable, we email you a personal invitation link.</li>
                <li>You confirm your email with a 6-digit code and begin your application.</li>
              </ol>
            </v-card>

            <!-- PORTRAIT DOORWAY PHOTO -->
            <div class="rounded-xl overflow-hidden flex-grow-1" style="min-height: 380px; background-color: var(--color-sage);">
              <img
                :src="IMAGES.requestAccessDoor"
                alt="Warm open doorway inviting guests in"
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
  phone: '',
  city_neighbourhood: '',
  referee_name: '',
  referee_relationship: '',
  referee_contact: '',
  referee_church: '',
  line_about_you: '',
  consent_given: false,
})

const submitting = ref(false)
const submitted = ref(false)
const errorMessage = ref('')

const isFormValid = computed(() => {
  return (
    form.value.name.trim() &&
    form.value.email.trim() &&
    form.value.phone.trim() &&
    form.value.city_neighbourhood.trim() &&
    form.value.referee_name.trim() &&
    form.value.referee_relationship.trim() &&
    form.value.referee_contact.trim() &&
    form.value.consent_given
  )
})

async function handleSubmit() {
  if (!isFormValid.value) return
  submitting.value = true
  errorMessage.value = ''

  try {
    await http.post('/access-requests', form.value)
    submitted.value = true
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Failed to submit access request. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.object-cover {
  object-fit: cover;
}

.footer-bar {
  background-color: var(--color-forest);
}

.cursor-pointer {
  cursor: pointer;
}
</style>

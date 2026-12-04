<template>
  <PortalLayout page-title="Host Family Application">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else class="host-application">
      <!-- Header + Draft status chip -->
      <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-1">
        <h1 class="font-serif text-h4 mb-0">Host family application</h1>
        <v-chip
          size="small"
          :class="isReadOnly ? 'bg-primary text-white' : 'chip-warning'"
          class="font-weight-medium"
        >
          {{ statusChipText }}
        </v-chip>
      </div>
      <p class="text-body-2 mb-4" style="color: #6B6F69;">
        This replaces the paper form. Hosts complete everything online, can save and return, and add photos as they go.
      </p>

      <!-- 6-Step Progress Stepper -->
      <v-row dense class="mb-4">
        <v-col v-for="step in stepperSteps" :key="step.key" cols="6" sm="4" md>
          <div
            class="stepper-pill pa-3 rounded-lg text-body-2 font-weight-medium d-flex align-center justify-center ga-2"
            :class="step.state"
          >
            <v-icon v-if="step.state === 'done'" size="16">mdi-check</v-icon>
            <span>{{ step.label }}</span>
          </div>
        </v-col>
      </v-row>

      <!-- Locked Notice / Read-Only Notice -->
      <div
        v-if="!isReadOnly"
        class="pa-3 px-4 rounded-lg mb-4 d-flex align-center ga-3 text-body-2"
        style="background: #FAF6EE; border: 1px solid #E4DCCD; color: #5C5F5A;"
      >
        <v-icon size="18" color="secondary">mdi-lock-outline</v-icon>
        <span>
          Your host dashboard, property, calendar and documents unlock once JAYS approves your application. Until then this is the only part of the portal you can use.
        </span>
      </div>

      <div
        v-else
        class="pa-3 px-4 rounded-lg mb-4 d-flex flex-wrap align-center justify-space-between ga-3 text-body-2"
        style="background: #EEF0E8; border: 1px solid #B4C1AD; color: #294C40;"
      >
        <span>
          Your application has been submitted and is now read-only.
        </span>
        <v-btn size="small" color="primary" variant="flat" to="/host/application/status" class="text-none">
          View application status
        </v-btn>
      </div>

      <!-- Section Jump Pills -->
      <div class="d-flex flex-wrap ga-2 mb-5">
        <v-chip
          v-for="sec in sectionNav"
          :key="sec.id"
          size="small"
          :color="activeSection === sec.id ? 'primary' : undefined"
          :variant="activeSection === sec.id ? 'flat' : 'tonal'"
          class="cursor-pointer font-weight-medium"
          @click="scrollToSection(sec.id)"
        >
          {{ sec.label }}
        </v-chip>
      </div>

      <!-- Two-Column Sections Grid -->
      <v-row>
        <!-- Section A -->
        <v-col id="sec-a" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">A · About you and your household</h2>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="a-names">Full name(s) of host(s)</label>
              <input id="a-names" v-model="answers.host_names" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="e.g. Grace Wanjiku" />
            </div>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="a-phone">Phone</label>
              <input id="a-phone" v-model="answers.phone" :disabled="isReadOnly" type="tel" class="labelled-box-input" placeholder="+254 7XX XXX XXX" />
            </div>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="a-email">Email</label>
              <input id="a-email" v-model="answers.email" :disabled="isReadOnly" type="email" class="labelled-box-input" placeholder="grace@email.com" />
            </div>

            <div class="labelled-box mb-4">
              <label class="labelled-box-label" for="a-location">Location (town and neighbourhood)</label>
              <input id="a-location" v-model="answers.location" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="e.g. Nakuru · Milimani" />
            </div>

            <div class="mb-3">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">Accommodation category</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="cat in categories"
                  :key="cat"
                  size="small"
                  :color="answers.category === cat ? 'primary' : undefined"
                  :variant="answers.category === cat ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && selectCategory(cat)"
                >
                  {{ cat }}
                </v-chip>
              </div>
            </div>

            <div class="labelled-box mb-1">
              <label class="labelled-box-label" for="a-type">Property type</label>
              <select id="a-type" v-model="answers.property_type" :disabled="isReadOnly" class="labelled-box-input">
                <option value="" disabled>Select property type</option>
                <option v-for="t in availablePropertyTypes" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>
            <div class="text-caption mb-3" style="color: #6B6F69;">
              Choose the category first, then the property type that fits best.
            </div>

            <v-row dense>
              <v-col cols="6">
                <div class="labelled-box mb-3">
                  <label class="labelled-box-label" for="a-adults">Adults in the home</label>
                  <input id="a-adults" v-model.number="answers.adults_count" :disabled="isReadOnly" type="number" min="1" class="labelled-box-input" />
                </div>
              </v-col>
              <v-col cols="6">
                <div class="labelled-box mb-3">
                  <label class="labelled-box-label" for="a-children">Children in the home</label>
                  <input id="a-children" v-model.number="answers.children_count" :disabled="isReadOnly" type="number" min="0" class="labelled-box-input" />
                </div>
              </v-col>
            </v-row>

            <div class="labelled-box">
              <label class="labelled-box-label" for="a-occupants">Regular long-term occupants</label>
              <input id="a-occupants" v-model="answers.other_occupants" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="None, or specify" />
            </div>
          </v-card>
        </v-col>

        <!-- Section B -->
        <v-col id="sec-b" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">B · Why JAYS</h2>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">How did you hear about JAYS Homely?</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="src in heardFromOptions"
                  :key="src"
                  size="small"
                  :color="answers.heard_from === src ? 'primary' : undefined"
                  :variant="answers.heard_from === src ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.heard_from = src)"
                >
                  {{ src }}
                </v-chip>
              </div>
            </div>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">
                Do you know anyone connected to JAYS, personally or through church?
              </div>
              <div class="d-flex ga-2">
                <v-chip
                  v-for="opt in ['Yes', 'No']"
                  :key="opt"
                  size="small"
                  :color="answers.knows_someone === opt ? 'primary' : undefined"
                  :variant="answers.knows_someone === opt ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.knows_someone = opt)"
                >
                  {{ opt }}
                </v-chip>
              </div>
            </div>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="b-explain">If yes, please explain</label>
              <input id="b-explain" v-model="answers.knows_someone_details" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="e.g. Pastor John Kamau, our church" />
            </div>

            <div class="labelled-box mb-4">
              <label class="labelled-box-label" for="b-why">In your own words, why do you want to host with JAYS?</label>
              <textarea id="b-why" v-model="answers.why_jays" :disabled="isReadOnly" rows="4" class="labelled-box-input" placeholder="Share your heart for hospitality and community..." />
            </div>

            <v-divider class="my-4" />
            <div class="text-caption font-weight-bold text-uppercase mb-2" style="color: #A85A38;">
              Reference contact
            </div>
            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="b-ref-name">Referee name</label>
              <input id="b-ref-name" v-model="answers.references[0].referee_name" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="e.g. Pastor John Kamau" />
            </div>
            <v-row dense>
              <v-col cols="6">
                <div class="labelled-box">
                  <label class="labelled-box-label" for="b-ref-rel">Relationship</label>
                  <input id="b-ref-rel" v-model="answers.references[0].relationship" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="e.g. Pastor" />
                </div>
              </v-col>
              <v-col cols="6">
                <div class="labelled-box">
                  <label class="labelled-box-label" for="b-ref-contact">Phone or email</label>
                  <input id="b-ref-contact" v-model="answers.references[0].contact" :disabled="isReadOnly" type="text" class="labelled-box-input" placeholder="+254 7XX XXX XXX" />
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>

        <!-- Section C -->
        <v-col id="sec-c" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">C · Your heart for hospitality</h2>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">Have you hosted guests in your home before?</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="opt in ['Yes, frequently', 'Yes, occasionally', 'No']"
                  :key="opt"
                  size="small"
                  :color="answers.hosted_before === opt ? 'primary' : undefined"
                  :variant="answers.hosted_before === opt ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.hosted_before = opt)"
                >
                  {{ opt }}
                </v-chip>
              </div>
            </div>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="c-welcome">How do you usually welcome guests into your home?</label>
              <textarea id="c-welcome" v-model="answers.welcome_style" :disabled="isReadOnly" rows="3" class="labelled-box-input" />
            </div>

            <div class="labelled-box">
              <label class="labelled-box-label" for="c-enjoy">What do you enjoy most about hosting visitors?</label>
              <textarea id="c-enjoy" v-model="answers.enjoy_most" :disabled="isReadOnly" rows="3" class="labelled-box-input" />
            </div>
          </v-card>
        </v-col>

        <!-- Section D -->
        <v-col id="sec-d" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">D · Your home and guest space</h2>

            <div class="labelled-box mb-4">
              <label class="labelled-box-label" for="d-space">Describe the space for guests (room type, privacy, amenities)</label>
              <textarea id="d-space" v-model="answers.guest_space_description" :disabled="isReadOnly" rows="3" class="labelled-box-input" />
            </div>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">What the guest gets</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="acc in ['Private room', 'Shared room', 'Entire place']"
                  :key="acc"
                  size="small"
                  :color="answers.guest_access === acc ? 'primary' : undefined"
                  :variant="answers.guest_access === acc ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.guest_access = acc)"
                >
                  {{ acc }}
                </v-chip>
              </div>
            </div>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-1" style="color: #6B6F69;">Guests will have access to</div>
              <div class="d-flex flex-wrap ga-4">
                <v-checkbox
                  v-for="item in amenityOptions"
                  :key="item"
                  v-model="answers.amenities"
                  :label="item"
                  :value="item"
                  :disabled="isReadOnly"
                  color="primary"
                  density="compact"
                  hide-details
                />
              </div>
            </div>

            <div class="labelled-box mb-4">
              <label class="labelled-box-label" for="d-clean">How do you keep your home clean and safe?</label>
              <textarea id="d-clean" v-model="answers.clean_and_safe" :disabled="isReadOnly" rows="2" class="labelled-box-input" />
            </div>

            <div class="pa-4 rounded-xl mt-2" style="background: #FAF6ED; border: 2px dashed #A85A38;">
              <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-2">
                <div class="d-flex align-center ga-2">
                  <v-icon color="#A85A38" size="22">mdi-camera-plus-outline</v-icon>
                  <span class="font-serif text-subtitle-1 font-weight-bold" style="color: #294C40;">
                    Photos of the guest room
                  </span>
                </div>
                <v-chip
                  size="small"
                  :color="photos.length >= 4 ? 'success' : 'warning'"
                  variant="flat"
                  class="font-weight-bold"
                >
                  {{ photos.length }} / 4 minimum uploaded (max 10)
                </v-chip>
              </div>
              <p class="text-body-2 mb-3" style="color: #4A4D49;">
                Please upload clear photos of the bedroom, bathroom, and common living area (at least 4 photos required).
              </p>
              <div class="d-flex flex-wrap ga-2 align-center">
                <div
                  v-for="photo in photos"
                  :key="photo.id"
                  class="photo-thumb-box position-relative"
                >
                  <img
                    v-if="photoUrls[photo.id]"
                    :src="photoUrls[photo.id]"
                    alt="Guest space"
                    class="w-100 h-100 rounded-lg"
                    style="object-fit: cover;"
                  />
                  <v-btn
                    v-if="!isReadOnly"
                    icon="mdi-close"
                    size="x-small"
                    color="error"
                    variant="flat"
                    class="photo-remove-btn"
                    @click="removePhoto(photo.id)"
                  />
                </div>

                <label v-if="!isReadOnly && photos.length < 10" class="photo-add-box d-flex flex-column align-center justify-center cursor-pointer pa-2 text-center" style="width: 112px; height: 92px;">
                  <v-progress-circular v-if="uploadingPhoto" indeterminate size="22" color="primary" />
                  <template v-else>
                    <v-icon color="primary" size="24">mdi-cloud-upload-outline</v-icon>
                    <span class="text-caption font-weight-bold mt-1" style="color: #294C40;">Add Photos</span>
                  </template>
                  <input type="file" accept="image/*" multiple class="d-none" @change="handlePhotoUpload" />
                </label>
              </div>
              <v-alert
                v-if="photoError"
                type="error"
                variant="tonal"
                density="compact"
                class="mt-2"
                closable
                @click:close="photoError = ''"
              >
                {{ photoError }}
              </v-alert>
            </div>
          </v-card>
        </v-col>

        <!-- Section E -->
        <v-col id="sec-e" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">E · Faith and values</h2>

            <div class="labelled-box mb-4">
              <label class="labelled-box-label" for="e-faith">JAYS is founded on Christian values. How does your faith shape the way you practise hospitality?</label>
              <textarea id="e-faith" v-model="answers.faith_hospitality" :disabled="isReadOnly" rows="4" class="labelled-box-input" />
            </div>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">
                Comfortable hosting guests of other cultures or denominations, in a respectful Christian home?
              </div>
              <div class="d-flex ga-2">
                <v-chip
                  v-for="opt in ['Yes', 'No', 'Unsure']"
                  :key="opt"
                  size="small"
                  :color="answers.comfortable_all_guests === opt ? 'primary' : undefined"
                  :variant="answers.comfortable_all_guests === opt ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.comfortable_all_guests = opt)"
                >
                  {{ opt }}
                </v-chip>
              </div>
            </div>

            <div class="labelled-box">
              <label class="labelled-box-label" for="e-practices">Household practices or expectations guests should know about</label>
              <textarea id="e-practices" v-model="answers.household_practices" :disabled="isReadOnly" rows="2" class="labelled-box-input" />
            </div>
          </v-card>
        </v-col>

        <!-- Section F -->
        <v-col id="sec-f" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">F · Availability</h2>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-2" style="color: #6B6F69;">How often could you host?</div>
              <div class="d-flex flex-wrap ga-2">
                <v-chip
                  v-for="opt in ['Occasionally', 'Monthly', 'Frequently']"
                  :key="opt"
                  size="small"
                  :color="answers.hosting_frequency === opt ? 'primary' : undefined"
                  :variant="answers.hosting_frequency === opt ? 'flat' : 'tonal'"
                  :disabled="isReadOnly"
                  @click="!isReadOnly && (answers.hosting_frequency = opt)"
                >
                  {{ opt }}
                </v-chip>
              </div>
            </div>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-1" style="color: #6B6F69;">Preferred length of stay</div>
              <div class="d-flex flex-wrap ga-4">
                <v-checkbox
                  v-for="len in ['1–3 nights', '4–7 nights', 'Longer stays']"
                  :key="len"
                  v-model="answers.preferred_stay_lengths"
                  :label="len"
                  :value="len"
                  :disabled="isReadOnly"
                  color="primary"
                  density="compact"
                  hide-details
                />
              </div>
            </div>

            <div class="labelled-box">
              <label class="labelled-box-label" for="f-limits">Any limits or boundaries we should know about?</label>
              <textarea id="f-limits" v-model="answers.availability_limits" :disabled="isReadOnly" rows="3" class="labelled-box-input" />
            </div>
          </v-card>
        </v-col>

        <!-- Section G -->
        <v-col id="sec-g" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">G · Your commitment</h2>

            <div class="mb-4">
              <div class="text-caption font-weight-medium mb-1" style="color: #6B6F69;">I am willing to</div>
              <v-checkbox
                v-model="answers.commitments"
                label="Take part in host onboarding and orientation"
                value="onboarding"
                :disabled="isReadOnly"
                color="primary"
                density="compact"
                hide-details
              />
              <v-checkbox
                v-model="answers.commitments"
                label="Communicate openly with the JAYS team"
                value="communicate"
                :disabled="isReadOnly"
                color="primary"
                density="compact"
                hide-details
              />
              <v-checkbox
                v-model="answers.commitments"
                label="Protect guest safety, dignity and privacy"
                value="safety"
                :disabled="isReadOnly"
                color="primary"
                density="compact"
                hide-details
              />
            </div>

            <div class="labelled-box">
              <label class="labelled-box-label" for="g-extra">Anything else we should know about you or your home?</label>
              <textarea id="g-extra" v-model="answers.anything_else" :disabled="isReadOnly" rows="3" class="labelled-box-input" />
            </div>
          </v-card>
        </v-col>

        <!-- Before you submit -->
        <v-col id="sec-submit" cols="12" md="6">
          <v-card class="jays-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <h2 class="font-serif text-h5 mb-2">Before you submit</h2>
              <p class="text-body-2 mb-4" style="color: #6B6F69;">
                Your listing stays hidden and your host dashboard stays locked until the JAYS team approves you.
              </p>

              <div v-if="!isReadOnly" class="mb-4">
                <v-checkbox
                  v-model="consents.trueAndComplete"
                  label="My answers are true and complete"
                  color="primary"
                  density="compact"
                  hide-details
                />
                <v-checkbox
                  v-model="consents.refereeContact"
                  label="I consent to JAYS contacting my referee and a church leader"
                  color="primary"
                  density="compact"
                  hide-details
                />
                <v-checkbox
                  v-model="consents.walkthrough"
                  label="I agree to a home walkthrough (virtual or in person)"
                  color="primary"
                  density="compact"
                  hide-details
                />
                <v-checkbox
                  v-model="consents.privacy"
                  label="I accept the JAYS privacy notice"
                  color="primary"
                  density="compact"
                  hide-details
                />
              </div>

              <h3 class="font-serif text-subtitle-1 mb-1">What happens next</h3>
              <p class="text-body-2 mb-3" style="color: #6B6F69; line-height: 1.55;">
                If shortlisted, we will arrange a short conversation, a home walkthrough (virtual or in person) and your host onboarding. After approval your dashboard opens and you read and sign the Host–Partner Agreement and legal declaration.
              </p>
              <p class="text-caption mb-4" style="color: #6B6F69;">
                Your answers are reviewed privately by the JAYS team. By submitting, you consent to receive WhatsApp coordination updates from JAYS Homestays.
              </p>
            </div>

            <div v-if="!isReadOnly">
              <v-alert v-if="feedback" :type="feedbackType" variant="tonal" density="compact" class="mb-3">
                {{ feedback }}
              </v-alert>

              <div class="d-flex flex-wrap ga-3">
                <v-btn
                  variant="outlined"
                  color="primary"
                  :loading="saving"
                  class="text-none font-weight-medium"
                  @click="saveDraft"
                >
                  Save draft
                </v-btn>
                <v-btn
                  color="secondary"
                  variant="flat"
                  :loading="submitting"
                  :disabled="!canSubmit"
                  class="text-none font-weight-medium"
                  @click="submitApplication"
                >
                  Submit application
                </v-btn>
              </div>
            </div>

            <div v-else class="mt-4 pt-4" style="border-top: 1px solid #E4DCCD;">
              <v-alert type="success" variant="tonal" density="compact" class="mb-3">
                Your application has been submitted ({{ statusChipText }}) and is read-only while under review.
              </v-alert>
              <v-btn
                to="/host/application/status"
                color="primary"
                variant="flat"
                class="text-none font-weight-medium"
              >
                View application status
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import { useAuthStore } from '@/stores/auth'
import http from '@/api/http'
import { compressImageFile } from '@/utils/imageCompress'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(true)
const saving = ref(false)
const submitting = ref(false)
const uploadingPhoto = ref(false)
const photoError = ref('')
const feedback = ref('')
const feedbackType = ref('success')

const application = ref(null)
const photos = ref([])
const photoUrls = reactive({})
const activeSection = ref('sec-a')
const propertyTypesMap = ref({
  'Home-Stay': ['Private room', 'Shared room', 'Guest suite', 'Entire home'],
  'Farm-Stay': ['Farm cottage', 'Private room', 'Bungalow'],
  'Guest-House': ['Private suite', 'Cottage', 'Annex'],
})

const categories = ['Home-Stay', 'Farm-Stay', 'Guest-House']
const heardFromOptions = ['Personal referral', 'Church network', 'Friend / family', 'Online', 'Other']
const amenityOptions = ['Bathroom', 'Clean water', 'Secure storage', 'Internet']

const sectionNav = [
  { id: 'sec-a', label: 'A Basics' },
  { id: 'sec-b', label: 'B Why JAYS' },
  { id: 'sec-c', label: 'C Hospitality' },
  { id: 'sec-d', label: 'D Home' },
  { id: 'sec-e', label: 'E Faith and values' },
  { id: 'sec-f', label: 'F Availability' },
  { id: 'sec-g', label: 'G Commitment' },
  { id: 'sec-submit', label: 'Review and submit' },
]

const answers = reactive({
  host_names: '',
  phone: '',
  email: '',
  location: '',
  category: 'Home-Stay',
  property_type: 'Private room',
  adults_count: 2,
  children_count: 0,
  other_occupants: '',
  heard_from: 'Personal referral',
  knows_someone: 'Yes',
  knows_someone_details: '',
  why_jays: '',
  references: [{ referee_name: '', relationship: '', contact: '' }],
  hosted_before: 'Yes, occasionally',
  welcome_style: '',
  enjoy_most: '',
  guest_space_description: '',
  guest_access: 'Private room',
  amenities: ['Bathroom', 'Clean water', 'Internet'],
  clean_and_safe: '',
  faith_hospitality: '',
  comfortable_all_guests: 'Yes',
  household_practices: '',
  hosting_frequency: 'Monthly',
  preferred_stay_lengths: ['1–3 nights'],
  availability_limits: '',
  commitments: ['onboarding', 'communicate'],
  anything_else: '',
})

const consents = reactive({
  trueAndComplete: false,
  refereeContact: false,
  walkthrough: false,
  privacy: false,
})

const isReadOnly = computed(() => application.value && application.value.status !== 'draft')

const statusChipText = computed(() => {
  if (!application.value) return 'Draft'
  if (application.value.status === 'draft') return 'Draft saved'
  return application.value.status.replace('_', ' ')
})

const availablePropertyTypes = computed(() => {
  return propertyTypesMap.value[answers.category] || ['Private room', 'Shared room', 'Entire place']
})

const stepperSteps = computed(() => {
  const s = application.value?.status || 'draft'
  const approved = authStore.isApprovedHost
  const active = authStore.isActiveHost
  return [
    { key: 'inv', label: 'Invited', state: 'done' },
    { key: 'app', label: 'Application', state: s === 'draft' ? 'current' : 'done' },
    { key: 'ver', label: 'Verification', state: approved ? 'done' : (s !== 'draft' ? 'current' : 'upcoming') },
    { key: 'appd', label: 'Approved', state: approved ? 'done' : 'upcoming' },
    { key: 'agr', label: 'Agreement', state: active ? 'done' : (approved ? 'current' : 'upcoming') },
    { key: 'act', label: 'Activated', state: active ? 'done' : 'upcoming' },
  ]
})

const canSubmit = computed(() => {
  return (
    consents.trueAndComplete &&
    consents.refereeContact &&
    consents.walkthrough &&
    consents.privacy
  )
})

async function loadPhotoPreview(photoId) {
  try {
    const res = await http.get(`/host/photos/${photoId}`, { responseType: 'blob' })
    photoUrls[photoId] = URL.createObjectURL(res.data)
  } catch {
    // ignore missing preview
  }
}

onMounted(async () => {
  try {
    const [appRes, metaRes] = await Promise.all([
      http.get('/host/application'),
      http.get('/meta/property-types').catch(() => null),
    ])

    if (metaRes?.data?.categories) {
      propertyTypesMap.value = metaRes.data.categories
    }

    application.value = appRes.data.application
    photos.value = appRes.data.photos || []

    const saved = appRes.data.application?.answers || {}
    Object.assign(answers, saved)
    if (!answers.references || !answers.references.length) {
      answers.references = [{ referee_name: '', relationship: '', contact: '' }]
    }
    if (!answers.host_names && authStore.user?.name) {
      answers.host_names = authStore.user.name
    }
    if (!answers.email && authStore.user?.email) {
      answers.email = authStore.user.email
    }

    for (const p of photos.value) {
      loadPhotoPreview(p.id)
    }
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  Object.values(photoUrls).forEach((url) => URL.revokeObjectURL(url))
})

function selectCategory(cat) {
  answers.category = cat
  const list = propertyTypesMap.value[cat] || []
  if (list.length && !list.includes(answers.property_type)) {
    answers.property_type = list[0]
  }
}

function scrollToSection(id) {
  activeSection.value = id
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

async function saveDraft() {
  feedback.value = ''
  saving.value = true
  try {
    await http.put('/host/application', { answers })
    feedbackType.value = 'success'
    feedback.value = 'Draft saved. You can return anytime.'
  } catch (err) {
    feedbackType.value = 'error'
    feedback.value = err.response?.data?.message || 'Could not save draft.'
  } finally {
    saving.value = false
  }
}

async function submitApplication() {
  feedback.value = ''
  submitting.value = true
  try {
    await http.post('/host/application/submit', {
      answers,
      consent_information_true: consents.trueAndComplete,
      consent_referee_contact: consents.refereeContact,
      consent_alignment_conversation: consents.walkthrough,
      consent_privacy: consents.privacy,
    })
    router.push('/host/application/status')
  } catch (err) {
    feedbackType.value = 'error'
    const firstFieldError = err.response?.data?.errors
      ? Object.values(err.response.data.errors).flat()[0]
      : null
    feedback.value = firstFieldError || err.response?.data?.message || err.response?.data?.error || 'Please check required fields and try again.'
  } finally {
    submitting.value = false
  }
}

async function handlePhotoUpload(event) {
  const files = Array.from(event.target.files || [])
  if (!files.length) return
  uploadingPhoto.value = true
  photoError.value = ''
  try {
    for (const file of files) {
      if (photos.value.length >= 10) break
      const prepared = await compressImageFile(file)
      const formData = new FormData()
      formData.append('photo', prepared)
      const res = await http.post('/host/application/photos', formData)
      const photo = res.data.photo
      photos.value.push(photo)
      loadPhotoPreview(photo.id)
    }
  } catch (err) {
    const msg = err.response?.data?.message || err.response?.data?.error || 'Could not upload photo.'
    photoError.value = msg
    feedbackType.value = 'error'
    feedback.value = msg
  } finally {
    uploadingPhoto.value = false
    event.target.value = ''
  }
}

async function removePhoto(id) {
  await http.delete(`/host/application/photos/${id}`)
  photos.value = photos.value.filter((p) => p.id !== id)
  if (photoUrls[id]) {
    URL.revokeObjectURL(photoUrls[id])
    delete photoUrls[id]
  }
}
</script>

<style scoped>
.stepper-pill {
  border: 1px solid var(--color-line);
}

.stepper-pill.done {
  background-color: #B4C1AD;
  border-color: #A2B19A;
  color: #1E372E;
}

.stepper-pill.current {
  background-color: var(--color-forest);
  border-color: var(--color-forest);
  color: #FFFFFF;
}

.stepper-pill.upcoming {
  background-color: #FFFFFF;
  color: #6B6F69;
}

.photo-thumb-box {
  width: 72px;
  height: 54px;
  border-radius: 8px;
  background: #EBE5D9;
  border: 1px solid var(--color-line);
}

.photo-remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px !important;
  height: 20px !important;
}

.photo-add-box {
  width: 72px;
  height: 54px;
  border-radius: 8px;
  border: 1.5px dashed var(--color-line);
  background: #FAF6EE;
}
</style>

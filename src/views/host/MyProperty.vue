<template>
  <PortalLayout page-title="My Property">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else-if="property" class="my-property">
      <h1 class="font-serif text-h4 mb-4">My property</h1>

      <v-row>
        <!-- Left: Main Property Card -->
        <v-col cols="12" md="7">
          <v-card class="jays-card pa-6">
            <div class="d-flex flex-wrap align-center justify-space-between ga-2 mb-4">
              <h2 class="font-serif text-h5 mb-0">{{ property.name || 'My Homestay' }}</h2>
              <v-chip size="small" style="background: #EEF0E8; color: #294C40;" class="font-weight-medium text-capitalize">
                {{ property.status || 'Active' }}
              </v-chip>
            </div>

            <!-- Photos strip -->
            <div class="mb-5">
              <div class="d-flex flex-wrap ga-2 align-center">
                <div
                  v-for="photo in photos"
                  :key="photo.id"
                  class="prop-photo-tile position-relative"
                >
                  <img
                    v-if="photoUrls[photo.id]"
                    :src="photoUrls[photo.id]"
                    :alt="photo.caption || property.name"
                    class="w-100 h-100 rounded-lg"
                    style="object-fit: cover;"
                  />
                  <v-btn
                    icon="mdi-close"
                    size="x-small"
                    color="error"
                    variant="flat"
                    class="photo-remove-btn"
                    @click="removePhoto(photo.id)"
                  />
                </div>

                <label v-if="photos.length < 20" class="prop-photo-add d-flex flex-column align-center justify-center cursor-pointer">
                  <v-progress-circular v-if="uploadingPhoto" indeterminate size="20" color="primary" />
                  <template v-else>
                    <v-icon size="20" color="primary">mdi-camera-plus-outline</v-icon>
                    <span class="text-caption mt-1" style="color: #6B6F69; font-size: 10px;">Add photo</span>
                  </template>
                  <input type="file" accept="image/*" class="d-none" @change="handlePhotoUpload" />
                </label>
              </div>
            </div>

            <!-- Key-value details table -->
            <div class="prop-details-list">
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Category</div>
                <div class="prop-value text-body-2 font-weight-bold">{{ property.category || '—' }}</div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Location</div>
                <div class="prop-value text-body-2 font-weight-bold">{{ property.city_neighbourhood || '—' }}</div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Guest space</div>
                <div class="prop-value text-body-2 font-weight-bold">
                  {{ [property.property_type, property.guest_access].filter(Boolean).join(' · ') || '—' }}
                </div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Bathrooms</div>
                <div class="prop-value text-body-2 font-weight-bold">{{ property.bathrooms ?? '—' }}</div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Amenities</div>
                <div class="prop-value text-body-2 font-weight-bold">
                  {{ property.amenities?.length ? property.amenities.join(', ') : '—' }}
                </div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Safety features</div>
                <div class="prop-value text-body-2 font-weight-bold">
                  {{ property.safety_features?.length ? property.safety_features.join(', ') : '—' }}
                </div>
              </div>
              <div class="prop-detail-row d-flex flex-column flex-sm-row py-3">
                <div class="prop-label text-body-2" style="color: #6B6F69;">Description</div>
                <div class="prop-value text-body-2">{{ property.description || '—' }}</div>
              </div>
            </div>

            <div class="mt-5">
              <v-btn color="primary" variant="flat" class="text-none font-weight-medium px-5" @click="openChangeDialog">
                Propose changes
              </v-btn>
            </div>
          </v-card>
        </v-col>

        <!-- Right: Change Requests -->
        <v-col cols="12" md="5">
          <v-card class="jays-card pa-6">
            <h2 class="font-serif text-h5 mb-4">Change requests</h2>

            <div v-if="changeRequests.length === 0" class="text-body-2 mb-4" style="color: #6B6F69;">
              No change requests submitted yet.
            </div>

            <div v-else class="d-flex flex-column ga-3 mb-4">
              <div
                v-for="cr in changeRequests"
                :key="cr.id"
                class="pa-3 rounded-lg"
                style="border: 1px solid var(--color-line); background: #FAF6EE;"
              >
                <div class="d-flex align-center justify-space-between ga-2 mb-1">
                  <span class="text-body-2 font-weight-bold text-capitalize">
                    {{ formatProposedSummary(cr.proposed_data) }}
                  </span>
                  <v-chip
                    size="x-small"
                    :class="cr.status === 'pending' ? 'chip-warning' : ''"
                    :color="cr.status === 'approved' ? 'primary' : (cr.status === 'rejected' ? 'error' : undefined)"
                    :variant="cr.status === 'pending' ? 'flat' : 'tonal'"
                    class="font-weight-medium"
                  >
                    {{ cr.status === 'pending' ? 'Pending review' : cr.status }}
                  </v-chip>
                </div>
                <div class="text-caption" style="color: #6B6F69;">
                  Sent {{ cr.created_at }}
                  <span v-if="cr.review_note"> · {{ cr.review_note }}</span>
                </div>
              </div>
            </div>

            <p class="text-caption mb-0" style="color: #6B6F69; line-height: 1.55;">
              Core property details are reviewed by JAYS before they go live. Contact preferences and your calendar are yours to edit freely.
            </p>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <!-- Propose Changes Modal -->
    <v-dialog v-model="changeDialog" max-width="600">
      <v-card class="jays-card pa-2">
        <v-card-title class="d-flex align-center justify-space-between font-serif text-h5 pa-4">
          <span>Propose property changes</span>
          <v-btn icon="mdi-close" variant="text" size="small" @click="changeDialog = false" />
        </v-card-title>
        <v-divider />
        <form @submit.prevent="submitChangeRequest">
          <v-card-text class="pa-5">
            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="prop-name">Property name</label>
              <input id="prop-name" v-model="proposed.name" type="text" class="labelled-box-input" />
            </div>
            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="prop-loc">Location / neighbourhood</label>
              <input id="prop-loc" v-model="proposed.city_neighbourhood" type="text" class="labelled-box-input" />
            </div>
            <v-row dense class="mb-3">
              <v-col cols="6">
                <div class="labelled-box">
                  <label class="labelled-box-label" for="prop-type">Property type</label>
                  <input id="prop-type" v-model="proposed.property_type" type="text" class="labelled-box-input" />
                </div>
              </v-col>
              <v-col cols="6">
                <div class="labelled-box">
                  <label class="labelled-box-label" for="prop-baths">Bathrooms</label>
                  <input id="prop-baths" v-model.number="proposed.bathrooms" type="number" min="1" max="10" class="labelled-box-input" />
                </div>
              </v-col>
            </v-row>
            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="prop-desc">Description</label>
              <textarea id="prop-desc" v-model="proposed.description" rows="3" class="labelled-box-input" />
            </div>

            <v-alert v-if="changeError" type="error" variant="tonal" density="compact">
              {{ changeError }}
            </v-alert>
          </v-card-text>
          <v-divider />
          <v-card-actions class="pa-4 justify-end ga-2">
            <v-btn variant="text" class="text-none" @click="changeDialog = false">Cancel</v-btn>
            <v-btn type="submit" color="primary" variant="flat" :loading="submittingChange" class="text-none">
              Submit for review
            </v-btn>
          </v-card-actions>
        </form>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const loading = ref(true)
const property = ref(null)
const photos = ref([])
const photoUrls = reactive({})
const changeRequests = ref([])
const uploadingPhoto = ref(false)

const changeDialog = ref(false)
const submittingChange = ref(false)
const changeError = ref('')
const proposed = reactive({
  name: '',
  city_neighbourhood: '',
  property_type: '',
  bathrooms: 1,
  description: '',
})

async function loadPhotoPreview(photoId) {
  try {
    const res = await http.get(`/host/photos/${photoId}`, { responseType: 'blob' })
    photoUrls[photoId] = URL.createObjectURL(res.data)
  } catch {
    // ignore
  }
}

async function fetchProperty() {
  loading.value = true
  try {
    const res = await http.get('/host/property')
    property.value = res.data.property
    photos.value = res.data.photos || []
    changeRequests.value = res.data.change_requests || []
    for (const p of photos.value) {
      if (!photoUrls[p.id]) loadPhotoPreview(p.id)
    }
  } finally {
    loading.value = false
  }
}

onMounted(fetchProperty)

onBeforeUnmount(() => {
  Object.values(photoUrls).forEach((url) => URL.revokeObjectURL(url))
})

function openChangeDialog() {
  if (!property.value) return
  proposed.name = property.value.name || ''
  proposed.city_neighbourhood = property.value.city_neighbourhood || ''
  proposed.property_type = property.value.property_type || ''
  proposed.bathrooms = property.value.bathrooms || 1
  proposed.description = property.value.description || ''
  changeError.value = ''
  changeDialog.value = true
}

async function submitChangeRequest() {
  changeError.value = ''
  submittingChange.value = true
  try {
    await http.post('/host/property/change-request', { proposed })
    changeDialog.value = false
    await fetchProperty()
  } catch (err) {
    changeError.value = err.response?.data?.error || err.response?.data?.message || 'Could not submit change request.'
  } finally {
    submittingChange.value = false
  }
}

async function handlePhotoUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return
  uploadingPhoto.value = true
  try {
    const formData = new FormData()
    formData.append('photo', file)
    const res = await http.post('/host/property/photos', formData)
    photos.value.push(res.data.photo)
    loadPhotoPreview(res.data.photo.id)
  } finally {
    uploadingPhoto.value = false
    event.target.value = ''
  }
}

async function removePhoto(id) {
  await http.delete(`/host/property/photos/${id}`)
  photos.value = photos.value.filter((p) => p.id !== id)
  if (photoUrls[id]) {
    URL.revokeObjectURL(photoUrls[id])
    delete photoUrls[id]
  }
}

function formatProposedSummary(data) {
  if (!data || typeof data !== 'object') return 'Property update'
  const keys = Object.keys(data).map((k) => k.replace('_', ' '))
  return keys.join(', ')
}
</script>

<style scoped>
.prop-photo-tile {
  width: 112px;
  height: 78px;
  border-radius: 10px;
  background: #EBE5D9;
  border: 1px solid var(--color-line);
}

.prop-photo-add {
  width: 112px;
  height: 78px;
  border-radius: 10px;
  border: 1.5px dashed var(--color-line);
  background: #FAF6EE;
}

.photo-remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 20px !important;
  height: 20px !important;
}

.prop-detail-row + .prop-detail-row {
  border-top: 1px solid var(--color-line);
}

.prop-label {
  min-width: 165px;
  flex-shrink: 0;
}
</style>

<template>
  <PortalLayout page-title="Compliance Documents">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else class="documents-page">
      <h1 class="font-serif text-h4 mb-4">Compliance documents</h1>

      <!-- Category Upload Cards -->
      <v-row class="mb-5">
        <v-col v-for="cat in categories" :key="cat.type" cols="12" sm="6" md="4">
          <v-card class="jays-card pa-5 h-100 d-flex flex-column justify-space-between">
            <div>
              <h2 class="font-serif text-h6 mb-1">{{ cat.title }}</h2>
              <p class="text-body-2 mb-4" style="color: #6B6F69;">
                {{ cat.subtitle }}
              </p>
            </div>
            <div>
              <v-btn
                variant="outlined"
                color="primary"
                size="small"
                block
                class="text-none font-weight-medium"
                @click="openUploadModal(cat)"
              >
                Upload PDF or photo
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Documents Table Card -->
      <v-card class="jays-card pa-5 mb-3">
        <div v-if="documents.length === 0" class="text-center py-6 text-body-2" style="color: #6B6F69;">
          No compliance documents uploaded yet. Choose a category above to upload your first record.
        </div>

        <v-table v-else density="comfortable" class="bg-transparent">
          <thead>
            <tr>
              <th class="text-left text-caption font-weight-bold" style="color: #6B6F69;">Document</th>
              <th class="text-left text-caption font-weight-bold" style="color: #6B6F69;">Uploaded</th>
              <th class="text-left text-caption font-weight-bold" style="color: #6B6F69;">Expires</th>
              <th class="text-left text-caption font-weight-bold" style="color: #6B6F69;">Status</th>
              <th class="text-right text-caption font-weight-bold" style="color: #6B6F69;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="doc in documents" :key="doc.id">
              <td class="text-body-2 font-weight-medium">
                <div>{{ typeLabel(doc.document_type) }}</div>
                <div class="text-caption" style="color: #6B6F69;">{{ doc.filename }}</div>
                <div v-if="doc.admin_note" class="text-caption mt-1" style="color: #924B2C;">
                  Note: {{ doc.admin_note }}
                </div>
              </td>
              <td class="text-body-2">{{ doc.uploaded_at }}</td>
              <td class="text-body-2">{{ formatDate(doc.expires_at) }}</td>
              <td>
                <v-chip
                  size="x-small"
                  :style="statusChipStyle(doc.status)"
                  class="font-weight-medium"
                >
                  {{ statusLabel(doc.status) }}
                </v-chip>
              </td>
              <td class="text-right">
                <div class="d-inline-flex align-center ga-2">
                  <v-btn
                    variant="text"
                    size="small"
                    color="primary"
                    class="text-none"
                    @click="viewDocument(doc)"
                  >
                    View
                  </v-btn>
                  <v-btn
                    v-if="doc.status === 'more_info_needed'"
                    variant="text"
                    size="small"
                    color="secondary"
                    class="text-none"
                    @click="openUploadModal(categories.find(c => c.type === doc.document_type))"
                  >
                    Replace
                  </v-btn>
                  <v-btn
                    v-if="doc.status === 'pending_review'"
                    variant="text"
                    size="small"
                    color="error"
                    class="text-none"
                    @click="deleteDocument(doc.id)"
                  >
                    Delete
                  </v-btn>
                </div>
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card>

      <p class="text-caption mb-0" style="color: #6B6F69;">
        Documents are private. Only you and the JAYS team can see them. JAYS reminds you before they expire.
      </p>
    </div>

    <!-- Upload Modal -->
    <v-dialog v-model="uploadDialog" max-width="480">
      <v-card class="jays-card pa-2">
        <v-card-title class="d-flex align-center justify-space-between font-serif text-h5 pa-4">
          <span>Upload {{ selectedCategory?.title }}</span>
          <v-btn icon="mdi-close" variant="text" size="small" @click="uploadDialog = false" />
        </v-card-title>
        <v-divider />
        <form @submit.prevent="submitUpload">
          <v-card-text class="pa-5">
            <p class="text-body-2 mb-4" style="color: #6B6F69;">
              {{ selectedCategory?.subtitle }}. Accepted formats: PDF, JPG, PNG (max 10 MB).
            </p>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="doc-file">File</label>
              <input
                id="doc-file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                class="labelled-box-input"
                required
                @change="onFileSelected"
              />
            </div>

            <div class="labelled-box mb-3">
              <label class="labelled-box-label" for="doc-expires">Expiry date (optional)</label>
              <input
                id="doc-expires"
                v-model="uploadExpiresAt"
                type="date"
                class="labelled-box-input"
              />
            </div>

            <v-alert v-if="uploadError" type="error" variant="tonal" density="compact">
              {{ uploadError }}
            </v-alert>
          </v-card-text>
          <v-divider />
          <v-card-actions class="pa-4 justify-end ga-2">
            <v-btn variant="text" class="text-none" @click="uploadDialog = false">Cancel</v-btn>
            <v-btn type="submit" color="primary" variant="flat" :loading="uploading" class="text-none">
              Upload document
            </v-btn>
          </v-card-actions>
        </form>
      </v-card>
    </v-dialog>
    <!-- In-app Document Viewer Dialog -->
    <v-dialog v-model="viewerOpen" max-width="860" @update:model-value="!$event && closeViewer()">
      <v-card class="jays-card overflow-hidden">
        <div class="d-flex align-center justify-space-between flex-wrap ga-2 px-5 py-3" style="background: #294C40; color: #FFFFFF;">
          <div class="d-flex align-center ga-3">
            <v-btn variant="text" size="small" class="text-none text-white px-2" @click="closeViewer">
              <v-icon start size="18">mdi-arrow-left</v-icon>
              Back
            </v-btn>
            <div class="text-body-2 font-weight-bold text-white">
              {{ viewerDoc ? typeLabel(viewerDoc.document_type) : '' }} — {{ viewerDoc?.filename || 'Document' }}
            </div>
          </div>
          <v-btn
            v-if="viewerUrl"
            :href="viewerUrl"
            :download="viewerDoc?.filename || 'document'"
            variant="outlined"
            size="small"
            class="text-none text-white"
            style="border-color: rgba(255,255,255,0.5);"
          >
            <v-icon start size="16">mdi-download</v-icon>
            Download
          </v-btn>
        </div>

        <div class="pa-4 text-center" style="background: #F7F1E7; max-height: 72vh; overflow: auto;">
          <iframe
            v-if="viewerIsPdf && viewerUrl"
            :src="viewerUrl"
            title="Document preview"
            style="width: 100%; height: 65vh; border: none; border-radius: 8px; background: #FFFFFF;"
          />
          <img
            v-else-if="viewerUrl"
            :src="viewerUrl"
            :alt="viewerDoc?.filename || 'Compliance document'"
            style="max-width: 100%; max-height: 66vh; object-fit: contain; border-radius: 8px; border: 1px solid #E4DCCD; background: #FFFFFF;"
          />
        </div>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const loading = ref(true)
const documents = ref([])
const viewerOpen = ref(false)
const viewerUrl = ref('')
const viewerDoc = ref(null)
const viewerIsPdf = ref(false)

const uploadDialog = ref(false)
const selectedCategory = ref(null)
const uploadFile = ref(null)
const uploadExpiresAt = ref('')
const uploading = ref(false)
const uploadError = ref('')

const categories = [
  { type: 'id_passport', title: 'ID / Passport', subtitle: 'National ID or Passport copy' },
  { type: 'licence', title: 'Licence', subtitle: 'Business, trade or home-stay licence' },
  { type: 'tax_records', title: 'Tax records', subtitle: 'KRA compliance records' },
  { type: 'insurance', title: 'Insurance', subtitle: 'Property or liability cover' },
  { type: 'safety', title: 'Safety', subtitle: 'Fire, electrical, structural' },
]

async function fetchDocuments() {
  loading.value = true
  try {
    const res = await http.get('/host/documents')
    documents.value = res.data.documents || []
  } finally {
    loading.value = false
  }
}

onMounted(fetchDocuments)

function typeLabel(type) {
  return categories.find((c) => c.type === type)?.title || type
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function statusLabel(status) {
  if (status === 'verified') return 'Verified'
  if (status === 'more_info_needed') return 'More info needed'
  return 'Pending review'
}

function statusChipStyle(status) {
  if (status === 'verified') return 'background: #EEF0E8; color: #294C40;'
  if (status === 'more_info_needed') return 'background: #F6DFD8; color: #924B2C;'
  return 'background: #F7E3B0; color: #6B4D00;'
}

function openUploadModal(cat) {
  selectedCategory.value = cat
  uploadFile.value = null
  uploadExpiresAt.value = ''
  uploadError.value = ''
  uploadDialog.value = true
}

function onFileSelected(event) {
  uploadFile.value = event.target.files?.[0] || null
}

async function submitUpload() {
  if (!uploadFile.value || !selectedCategory.value) return
  uploading.value = true
  uploadError.value = ''
  try {
    const formData = new FormData()
    formData.append('document_type', selectedCategory.value.type)
    formData.append('file', uploadFile.value)
    if (uploadExpiresAt.value) {
      formData.append('expires_at', uploadExpiresAt.value)
    }
    await http.post('/host/documents', formData)
    uploadDialog.value = false
    await fetchDocuments()
  } catch (err) {
    uploadError.value = err.response?.data?.message || 'Upload failed. Please check file size and format.'
  } finally {
    uploading.value = false
  }
}

async function viewDocument(doc) {
  const res = await http.get(`/host/documents/${doc.id}/view`, { responseType: 'blob' })
  if (viewerUrl.value) URL.revokeObjectURL(viewerUrl.value)
  viewerUrl.value = URL.createObjectURL(res.data)
  viewerDoc.value = doc
  const mime = res.data?.type || ''
  viewerIsPdf.value = mime.includes('pdf') || (doc.filename || '').toLowerCase().endsWith('.pdf')
  viewerOpen.value = true
}

function closeViewer() {
  viewerOpen.value = false
  if (viewerUrl.value) {
    URL.revokeObjectURL(viewerUrl.value)
    viewerUrl.value = ''
  }
  viewerDoc.value = null
}

async function deleteDocument(id) {
  await http.delete(`/host/documents/${id}`)
  await fetchDocuments()
}
</script>

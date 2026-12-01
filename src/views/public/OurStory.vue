<template>
  <div class="our-story-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 1200px;">
        <!-- PAGE INTRO -->
        <div class="mb-8" style="max-width: 800px;">
          <h1 class="font-serif text-h3 text-md-h2 text-forest mb-3">How JAYS began</h1>
          <p class="text-body-1 text-muted" style="color: #4A4D49; line-height: 1.7; font-size: 17px;">
            JAYS exists to offer hospitality that feels like home, held to professional standards of care, safety and service. We believe hospitality is ministry, stewardship and enterprise combined.
          </p>
        </div>

        <!-- FOUNDERS & SPARK SECTION -->
        <v-row class="mb-10">
          <v-col cols="12" md="6">
            <div class="position-relative rounded-xl overflow-hidden h-100" style="min-height: 380px; background-color: var(--color-sage);">
              <img
                :src="IMAGES.storyMain"
                alt="Family and friends preparing meal together in kitchen"
                class="w-100 h-100 object-cover"
                loading="lazy"
              />
              <div
                class="position-absolute bottom-0 left-0 right-0 pa-3 text-caption text-white"
                style="background: rgba(41, 76, 64, 0.85); backdrop-filter: blur(4px);"
              >
                Swap for the founders and their family when supplied
              </div>
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="pa-6 pa-md-8 jays-card h-100 d-flex flex-column justify-center ga-5">
              <div>
                <h3 class="font-serif text-h6 text-forest mb-2">The spark</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #6B6F69; line-height: 1.6;">
                  [Client to supply: who started JAYS, and the moment or experience that gave them the idea.]
                </p>
              </div>

              <div>
                <h3 class="font-serif text-h6 text-forest mb-2">The name and the mark</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #6B6F69; line-height: 1.6;">
                  [Client to supply: what “Jays” stands for, and why the sun, the birds and the roof.]
                </p>
              </div>

              <div>
                <h3 class="font-serif text-h6 text-forest mb-2">What we believe</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #6B6F69; line-height: 1.6;">
                  A stay should be more than a bed. It should be a genuine Christian home, cultural immersion rather than hotel impersonation, and respect, dignity and professional care for everyone under the roof.
                </p>
              </div>
            </v-card>
          </v-col>
        </v-row>

        <!-- WHAT WE HOLD TO (VALUES 6-GRID) -->
        <div class="mb-10">
          <h2 class="font-serif text-h4 text-forest mb-6">What we hold to</h2>
          <v-row>
            <v-col
              v-for="(val, idx) in valuesList"
              :key="idx"
              cols="12"
              sm="6"
              md="4"
            >
              <v-card class="pa-6 jays-card h-100">
                <h3 class="font-serif text-h6 text-forest mb-2">{{ val.title }}</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #6B6F69; line-height: 1.6;">
                  {{ val.desc }}
                </p>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <!-- WHERE WE ARE GOING (BOTTOM BANNER) -->
        <div class="position-relative rounded-xl overflow-hidden pa-8 pa-md-12 text-center mb-6" style="background-color: var(--color-forest); min-height: 280px; color: #FFFFFF;">
          <img
            :src="IMAGES.storyChapter3"
            alt="Warm Kenyan hospitality and tea sharing"
            class="position-absolute top-0 left-0 w-100 h-100 object-cover"
            style="opacity: 0.2;"
            loading="lazy"
          />
          <div class="position-relative" style="max-width: 680px; margin: 0 auto;">
            <h2 class="font-serif text-h3 mb-3" style="color: #FFFFFF !important; font-weight: 700;">Where we are going</h2>
            <p class="text-body-1 mb-6" style="line-height: 1.6; color: rgba(255,255,255,0.92);">
              A trusted network of homes grouped by city and region, each held to the same standards, each fully its own. [Client to confirm launch cities.]
            </p>
            <v-btn
              to="/request-access"
              rounded="pill"
              size="large"
              class="text-none font-weight-bold px-8"
              style="background-color: #F7C948 !important; color: #1E372E !important;"
            >
              Request access
            </v-btn>
          </div>
        </div>
      </div>
    </main>

    <!-- FOOTER -->
    <footer class="px-4 px-md-8 pb-6 mt-auto">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="footer-bar pa-4 pa-sm-5 rounded-xl d-flex flex-column flex-sm-row align-center justify-space-between ga-3 text-caption" style="color: #FFFFFF;">
          <div>JAYS Homestays · More Than a Stay. A Shared Life.</div>
          <div class="d-flex align-center ga-4" style="opacity: 0.9;">
            <span>hello@jayshomestays.co.ke</span>
            <span>·</span>
            <span>WhatsApp +254 7XX XXX XXX</span>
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
import PublicHeader from '@/components/PublicHeader.vue'
import IMAGES from '@/config/images'

const valuesList = [
  {
    title: 'Hospitality with dignity',
    desc: 'Every guest is treated as family, with respect and boundaries.',
  },
  {
    title: 'Faith with wisdom',
    desc: 'Christian values, expressed with sensitivity and integrity.',
  },
  {
    title: 'Stewardship',
    desc: 'Homes, relationships, finances and trust, managed responsibly.',
  },
  {
    title: 'Cultural respect',
    desc: 'Host and guest adapt to one another.',
  },
  {
    title: 'Excellence',
    desc: 'Cleanliness, safety and professionalism are never optional.',
  },
  {
    title: 'Accountability',
    desc: 'Clear standards, agreements and oversight.',
  },
]
</script>

<style scoped>
.object-cover {
  object-fit: cover;
}

.opacity-20 {
  opacity: 0.2;
}

.footer-bar {
  background-color: var(--color-forest);
}
</style>

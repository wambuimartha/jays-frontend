<template>
  <div class="our-story-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 1200px;">
        <!-- PAGE INTRO -->
        <div class="mb-8" style="max-width: 820px;">
          <h1 class="font-serif text-h3 text-md-h2 text-forest mb-3">How JAYS began</h1>
          <p class="text-body-1 font-weight-medium mb-2" style="color: #294C40; font-size: 18px;">
            From discovering our passions to creating a place of belonging.
          </p>
          <p class="text-body-1 text-muted mb-0" style="color: #4A4D49; line-height: 1.7; font-size: 16px;">
            JAYS exists to offer hospitality that feels like home, held to professional standards of care, safety and service. We believe hospitality is ministry, stewardship and enterprise combined.
          </p>
        </div>

        <!-- FOUNDERS & SPARK SECTION -->
        <v-row class="mb-6 align-center">
          <v-col cols="12" md="5">
            <div class="story-photo-wrap rounded-xl overflow-hidden" style="background-color: var(--color-sage);">
              <img
                :src="IMAGES.storyMain"
                alt="Family and friends preparing meal together in kitchen"
                class="w-100 h-100 object-cover"
                style="object-position: center 20%;"
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
              />
            </div>
          </v-col>

          <v-col cols="12" md="7">
            <v-card class="pa-6 pa-md-8 jays-card h-100 d-flex flex-column justify-center">
              <h3 class="font-serif text-h5 text-forest mb-3">The Spark</h3>
              <p class="text-body-2 text-muted mb-3" style="color: #4A4D49; line-height: 1.7;">
                Sometimes, the most meaningful ventures are not born out of a business idea, but out of discovering what truly matters to us.
              </p>
              <p class="text-body-2 text-muted mb-3" style="color: #4A4D49; line-height: 1.7;">
                Over the years, through our travels, ministry engagements and encounters with people from different cultures, we have come to appreciate the extraordinary power of simple hospitality. A welcoming home, a shared meal, a meaningful conversation — ordinary moments that often leave extraordinary impressions.
              </p>
              <p class="text-body-2 text-muted mb-3" style="color: #4A4D49; line-height: 1.7;">
                We began to imagine what could happen if hospitality became a bridge between people, cultures, faith and opportunity. What if a home could be more than a place to stay? What if it could become a place where strangers become friends, families discover new opportunities, and lives are enriched through shared experiences?
              </p>
              <p class="text-body-2 font-weight-medium mb-0" style="color: #294C40; line-height: 1.7;">
                That vision inspired JAYS Homely.
              </p>
            </v-card>
          </v-col>
        </v-row>

        <!-- THE NAME AND THE MARK & A GREATER PURPOSE (BELOW IMAGE) -->
        <v-row class="mb-10 align-stretch">
          <v-col cols="12" md="7">
            <v-card class="pa-6 pa-md-8 jays-card h-100">
              <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4 pb-3" style="border-bottom: 1px solid #EFEAE0;">
                <div>
                  <div class="text-caption font-weight-bold text-uppercase mb-1" style="color: #A85A38; letter-spacing: 0.6px;">
                    Our identity
                  </div>
                  <h3 class="font-serif text-h5 text-forest mb-0">The Name and the Mark</h3>
                </div>
                <img :src="IMAGES.logo" alt="JAYS Homely mark" style="height: 44px; width: auto;" loading="lazy" decoding="async" />
              </div>

              <p class="text-body-2 text-muted mb-3" style="color: #4A4D49; line-height: 1.7;">
                The name JAYS draws its inspiration from a remarkable family of birds known for their intelligence, resourcefulness and adaptability.
              </p>
              <p class="text-body-2 text-muted mb-4" style="color: #4A4D49; line-height: 1.7;">
                For us, the Jay became a symbol of reflection and discovery — looking within ourselves, recognizing our passions and strengths, and transforming them into ventures that create meaningful value for others.
              </p>

              <div class="text-caption font-weight-bold text-uppercase mb-3" style="color: #294C40; letter-spacing: 0.5px;">
                Our logo carries this story forward
              </div>

              <div class="d-flex flex-column ga-3 mb-4">
                <div class="d-flex align-start ga-3 pa-3 rounded-lg" style="background: #FBF8F3; border: 1px solid #EFEAE0;">
                  <v-avatar size="34" color="#EEF0E8" class="flex-shrink-0">
                    <v-icon size="18" color="#294C40">mdi-feather</v-icon>
                  </v-avatar>
                  <div class="text-body-2" style="color: #4A4D49; line-height: 1.55;">
                    <strong class="text-forest">The birds</strong> represent the freedom to explore, discover and connect beyond familiar boundaries.
                  </div>
                </div>

                <div class="d-flex align-start ga-3 pa-3 rounded-lg" style="background: #FBF8F3; border: 1px solid #EFEAE0;">
                  <v-avatar size="34" color="#FFF3D6" class="flex-shrink-0">
                    <v-icon size="18" color="#A85A38">mdi-weather-sunny</v-icon>
                  </v-avatar>
                  <div class="text-body-2" style="color: #4A4D49; line-height: 1.55;">
                    <strong class="text-forest">The rising sun</strong> symbolizes hope, new beginnings and the possibilities that emerge when people come together.
                  </div>
                </div>

                <div class="d-flex align-start ga-3 pa-3 rounded-lg" style="background: #FBF8F3; border: 1px solid #EFEAE0;">
                  <v-avatar size="34" color="#EEF0E8" class="flex-shrink-0">
                    <v-icon size="18" color="#294C40">mdi-home-heart</v-icon>
                  </v-avatar>
                  <div class="text-body-2" style="color: #4A4D49; line-height: 1.55;">
                    <strong class="text-forest">The roof</strong> represents the warmth, safety and belonging that we all seek, wherever life's journey takes us.
                  </div>
                </div>
              </div>

              <p class="text-body-2 font-italic mb-0" style="color: #294C40; line-height: 1.7;">
                Together, they express a simple conviction: wherever we travel, there is something deeply human about finding a place that feels like home.
              </p>
            </v-card>
          </v-col>

          <v-col cols="12" md="5">
            <v-card
              class="pa-6 pa-md-8 h-100 rounded-xl position-relative overflow-hidden"
              style="background: linear-gradient(155deg, #294C40 0%, #1E372E 100%); color: #FFFFFF; border: 1px solid #1E372E;"
            >
              <img
                :src="IMAGES.whoForHosts"
                alt=""
                aria-hidden="true"
                class="position-absolute top-0 left-0 w-100 h-100 object-cover"
                style="opacity: 0.45; pointer-events: none;"
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
              />
              <div
                class="position-absolute top-0 left-0 w-100 h-100"
                style="background: radial-gradient(circle at center, rgba(24, 48, 39, 0.72) 0%, rgba(24, 48, 39, 0.45) 58%, rgba(24, 48, 39, 0.22) 100%); pointer-events: none;"
              />
              <div class="position-relative d-flex flex-column justify-center align-center text-center h-100 px-2">
                <div>
                  <div class="d-inline-block px-3 py-1 rounded-pill mb-3 text-caption font-weight-bold" style="background: #F7C948; color: #1E372E; letter-spacing: 0.5px;">
                    OUR VISION
                  </div>
                  <h3 class="font-serif text-h4 mb-4" style="color: #FFFFFF !important; text-shadow: 0 1px 4px rgba(0,0,0,0.35);">A Greater Purpose</h3>
                  <p class="text-body-2 mb-4" style="color: #FFFFFF; line-height: 1.75; text-shadow: 0 1px 3px rgba(0,0,0,0.3);">
                    Rooted in Christian values and the rich tradition of African hospitality, JAYS seeks to build a trusted community where opening one's home becomes an opportunity to open one's heart.
                  </p>
                  <p class="text-body-2 mb-0" style="color: #FFFFFF; line-height: 1.75; text-shadow: 0 1px 3px rgba(0,0,0,0.3);">
                    We envision travellers discovering Africa through its people, host families creating sustainable livelihoods, friendships crossing geographical and cultural boundaries, and meaningful connections strengthening communities and Christian mission.
                  </p>
                </div>

                <div class="mt-6 pt-4 w-100" style="border-top: 1px solid rgba(255, 255, 255, 0.25);">
                  <div class="d-flex align-center justify-center ga-2 text-body-2 font-weight-medium" style="color: #F7C948;">
                    <v-icon size="18" color="#F7C948">mdi-earth</v-icon>
                    <span>Kenya to Africa — one home, one guest, one friendship at a time.</span>
                  </div>
                </div>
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
        <div class="position-relative rounded-xl overflow-hidden pa-6 pa-sm-8 pa-md-12 text-center mb-6" style="background-color: var(--color-forest); min-height: 300px; color: #FFFFFF;">
          <img
            :src="IMAGES.storyChapter3"
            alt="Warm Kenyan hospitality and tea sharing"
            class="position-absolute top-0 left-0 w-100 h-100 object-cover"
            width="1920"
            height="1280"
            loading="lazy"
            decoding="async"
          />
          <div class="story-banner-overlay" />
          <div class="position-relative" style="max-width: 760px; margin: 0 auto;">
            <h2 class="font-serif text-h4 text-md-h3 mb-4" style="color: #FFFFFF !important; font-weight: 700;">Where We Are Going</h2>
            <p class="text-body-1 mb-3" style="line-height: 1.65; color: rgba(255,255,255,0.94);">
              Our journey begins in Kenya, focusing on strategically located towns and regions with convenient road and air connectivity — Nairobi, Nakuru, Eldoret, Kitale, Mombasa, Kisumu and the Mount Kenya region.
            </p>
            <p class="text-body-1 mb-3" style="line-height: 1.65; color: rgba(255,255,255,0.94);">
              From these locations, we aim to grow a trusted network of welcoming homes, each reflecting its unique local character while upholding the same standards of hospitality, safety and care.
            </p>
            <p class="text-body-1 mb-6" style="line-height: 1.65; color: rgba(255,255,255,0.94);">
              As our network grows, we envision expanding across Africa, connecting people, cultures and communities through meaningful hospitality experiences.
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

.story-photo-wrap {
  aspect-ratio: 4 / 3;
}

@media (min-width: 960px) {
  .story-photo-wrap {
    aspect-ratio: 4 / 3;
    min-height: 340px;
  }
}

.story-banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(26, 52, 42, 0.56) 0%, rgba(26, 52, 42, 0.48) 100%);
}

.footer-bar {
  background-color: var(--color-forest);
}
</style>

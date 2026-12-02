<template>
  <div class="home-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <!-- PUBLIC HEADER -->
    <PublicHeader />

    <!-- HERO SECTION -->
    <section class="hero-section px-4 px-md-8 pt-4 pb-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="hero-card position-relative rounded-xl overflow-hidden d-flex align-center">
        <!-- Eager hero image with gradient overlay -->
        <img
          :src="IMAGES.homeHero"
          alt="Host warmly welcoming guests at home doorway"
          class="hero-bg-img"
          width="1672"
          height="941"
          fetchpriority="high"
        />
        <div class="hero-gradient-overlay" />

        <div class="hero-content position-relative pa-6 pa-sm-10 pa-md-14 text-white text-left" style="max-width: 540px;">
          <h1 class="font-serif text-h3 text-sm-h2 text-md-h1 text-white mb-4 hero-headline" style="color: #FFFFFF !important; line-height: 1.08;">
            More than a stay. A shared life.
          </h1>
          <p class="text-body-1 text-md-h6 font-weight-regular mb-8 hero-subtitle" style="color: rgba(255, 255, 255, 0.92); line-height: 1.6;">
            A curated network of Christian family homes, where guests are welcomed into real family life, with dignity, care and professional standards.
          </p>

          <div class="d-flex flex-wrap align-center ga-3 ga-sm-4">
            <v-btn
              to="/request-access"
              rounded="pill"
              size="large"
              class="text-none font-weight-bold px-7"
              style="background-color: #F7C948 !important; color: #1E372E !important;"
            >
              Request access
            </v-btn>

            <v-btn
              to="/our-story"
              rounded="pill"
              size="large"
              variant="outlined"
              class="text-none font-weight-medium px-7 text-white"
              style="border-color: rgba(255, 255, 255, 0.75); color: #FFFFFF !important; background: rgba(255, 255, 255, 0.08);"
            >
              Our story
            </v-btn>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- SECTION 1: WHAT A STAY FEELS LIKE -->
    <section class="px-4 px-md-8 py-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="mb-6">
          <h2 class="font-serif text-h4 text-forest mb-1">What a stay feels like</h2>
          <p class="text-body-2 text-muted" style="color: #6B6F69;">Three things every JAYS home shares.</p>
        </div>

        <v-row>
          <v-col
            v-for="(card, i) in stayCards"
            :key="i"
            cols="12"
            md="4"
          >
            <div class="stay-card rounded-xl overflow-hidden position-relative">
              <img
                :src="card.image"
                :alt="card.title"
                class="stay-card-img"
                width="800"
                height="534"
                loading="lazy"
                decoding="async"
              />
              <div class="stay-card-overlay" />
              <div class="stay-card-content position-absolute bottom-0 left-0 right-0 pa-5 pa-sm-6 text-white">
                <h3 class="font-serif text-h6 text-white mb-2">{{ card.title }}</h3>
                <p class="text-body-2 opacity-90 mb-0" style="line-height: 1.5;">{{ card.description }}</p>
              </div>
            </div>
          </v-col>
        </v-row>
      </div>
    </section>

    <!-- SECTION 2: HOW IT WORKS / STORY BLOCK -->
    <section id="how-it-works" class="px-4 px-md-8 py-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <v-card class="pa-6 pa-md-10 jays-card" style="border-radius: 20px;">
          <v-row align="center">
            <v-col cols="12" md="6">
              <div class="rounded-xl overflow-hidden how-it-works-img-wrap" style="background-color: var(--color-sage);">
                <img
                  :src="IMAGES.homeHowItWorks"
                  alt="Host warmly pouring tea for guests"
                  class="w-100 h-100 object-cover"
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </v-col>

            <v-col cols="12" md="6">
              <div class="ps-md-4">
                <h2 class="font-serif text-h4 text-forest mb-4" style="line-height: 1.3;">
                  Hospitality is ministry, stewardship and a way of life.
                </h2>
                <p class="text-body-1 text-muted mb-4" style="color: #4A4D49; line-height: 1.7;">
                  JAYS is a network of Christian family homes, curated and vetted, where guests are welcomed as family with respect, dignity and clear boundaries.
                </p>
                <p class="text-body-1 text-muted mb-5" style="color: #4A4D49; line-height: 1.7;">
                  Not a hotel. Not Airbnb. Not couch-surfing. A real home, warmly opened, and held to professional standards of cleanliness, safety and care.
                </p>

                <!-- Value chips -->
                <div class="d-flex flex-wrap ga-2 mb-6">
                  <v-chip
                    v-for="tag in ['Curated', 'Vetted', 'Values-driven', 'Professionally managed']"
                    :key="tag"
                    size="small"
                    class="font-weight-medium"
                    style="background-color: #EEF0E8; color: #294C40;"
                  >
                    {{ tag }}
                  </v-chip>
                </div>

                <!-- Quote box with sun border -->
                <div class="quote-box pa-4 rounded-lg" style="background: #FAF6ED; border-left: 4px solid #F7C948;">
                  <p class="font-serif text-h6 font-italic mb-1" style="color: #294C40;">
                    “They arrived as visitors. They left as family.”
                  </p>
                  <p class="text-caption text-muted mb-0" style="color: #6B6F69;">
                    [Guest or host quote, client to supply]
                  </p>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </div>
    </section>

    <!-- SECTION 3: WHO JAYS IS FOR -->
    <section class="px-4 px-md-8 py-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="mb-6">
          <h2 class="font-serif text-h4 text-forest mb-1">Who JAYS is for</h2>
          <p class="text-body-2 text-muted" style="color: #6B6F69;">Two sides of one table.</p>
        </div>

        <v-row>
          <v-col cols="12" md="6">
            <v-card class="jays-card overflow-hidden h-100 d-flex flex-column">
              <div class="who-img-wrap" style="background-color: var(--color-sage);">
                <img
                  :src="IMAGES.whoForHosts"
                  alt="Christian guests sharing fellowship in living space"
                  class="w-100 h-100 object-cover"
                  style="object-position: center 25%;"
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="pa-6 flex-grow-1">
                <h3 class="font-serif text-h5 text-forest mb-2">Guests</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #4A4D49; line-height: 1.6;">
                  International Christian travellers, mission teams and faith-based organisations, and Christian professionals and families, for short and medium stays.
                </p>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card class="jays-card overflow-hidden h-100 d-flex flex-column">
              <div class="who-img-wrap" style="background-color: var(--color-sage);">
                <img
                  :src="IMAGES.storyChapter4"
                  alt="Christian host family sharing a meal together"
                  class="w-100 h-100 object-cover"
                  style="object-position: center 20%;"
                  width="800"
                  height="534"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div class="pa-6 flex-grow-1">
                <h3 class="font-serif text-h5 text-forest mb-2">Hosts</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #4A4D49; line-height: 1.6;">
                  Christian families, mission-minded households and faith-aligned property owners whose homes are committed to safety, dignity and hospitality excellence.
                </p>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </section>

    <!-- SECTION 4: REFERRAL BAND (CTA) -->
    <section class="px-4 px-md-8 py-8 mb-6">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="cta-banner position-relative rounded-xl overflow-hidden pa-8 pa-md-12 text-center mb-0" style="color: #FFFFFF;">
          <img
            :src="IMAGES.referralBand"
            alt="Family gathered around home table"
            class="cta-bg-img"
            width="1920"
            height="1281"
            loading="lazy"
            decoding="async"
          />
          <div class="cta-overlay" />

          <div class="position-relative" style="max-width: 680px; margin: 0 auto;">
            <h2 class="font-serif text-h4 text-md-h3 mb-3" style="color: #FFFFFF !important; font-weight: 700;">
              Open your home to the world?
            </h2>
            <p class="text-body-1 mb-6" style="line-height: 1.6; color: rgba(255,255,255,0.92);">
              We are growing carefully, one trusted family at a time. Request access and our team will walk you through the application and onboarding personally.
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
    </section>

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

const stayCards = [
  {
    title: 'A seat at the table',
    description: 'Normal family life, not staged hospitality. Home-cooked meals and real conversation.',
    image: IMAGES.homeCardMeal,
  },
  {
    title: 'A culture, shared',
    description: 'Cultural immersion, not hotel impersonation. Host and guest adapt to each other with respect.',
    image: IMAGES.homeCardCraft,
  },
  {
    title: 'Safe and cared for',
    description: 'Every home is vetted and approved, and you know what to expect before you arrive.',
    image: IMAGES.homeCardEvening,
  },
]
</script>

<style scoped>
.hero-card {
  min-height: 480px;
  background-color: var(--color-sage);
}

.hero-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, rgba(41, 76, 64, 0.95) 0%, rgba(41, 76, 64, 0.75) 50%, rgba(41, 76, 64, 0.3) 100%);
}

@media (max-width: 600px) {
  .hero-gradient-overlay {
    background: linear-gradient(to bottom, rgba(41, 76, 64, 0.92) 0%, rgba(41, 76, 64, 0.85) 100%);
  }
}

.stay-card {
  height: 380px;
  background-color: var(--color-sage);
}

.stay-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.stay-card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(14, 28, 23, 0.9) 0%, rgba(14, 28, 23, 0.4) 50%, transparent 100%);
}

.how-it-works-img-wrap {
  aspect-ratio: 4 / 3;
}

.who-img-wrap {
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.object-cover {
  object-fit: cover;
}

.cta-banner {
  background-color: var(--color-forest);
  min-height: 280px;
}

.cta-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 1;
}

.cta-overlay {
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

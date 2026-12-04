<template>
  <div class="home-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <!-- PUBLIC HEADER -->
    <PublicHeader />

    <!-- HERO SECTION -->
    <section class="hero-section px-4 px-md-8 pt-4 pb-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <HeroCarousel />
      </div>
    </section>

    <!-- SECTION 1: WHAT A STAY FEELS LIKE -->
    <section v-reveal class="px-4 px-md-8 py-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <div class="mb-6 text-center text-md-left">
          <h2 class="font-serif text-h4 text-forest mb-1">What a stay feels like</h2>
          <p class="text-body-2 text-muted mb-0" style="color: #6B6F69;">Three things every JAYS home shares.</p>
        </div>

        <FeatureCarousel
          :slides="staySlides"
          :interval-ms="6500"
          aria-label="What a stay feels like"
        />
      </div>
    </section>

    <!-- SECTION 2: HOW IT WORKS / STORY BLOCK -->
    <section id="how-it-works" v-reveal class="px-4 px-md-8 py-8">
      <div class="mx-auto" style="max-width: 1200px;">
        <v-card class="pa-6 pa-md-10 jays-card how-it-works-card">
          <v-row align="center">
            <v-col cols="12" md="6">
              <div class="rounded-xl overflow-hidden how-it-works-img-wrap" style="background-color: var(--color-sage);">
                <img
                  :src="IMAGES.homeHowItWorks"
                  alt="Host warmly pouring tea for guests"
                  class="w-100 h-100 object-cover how-it-works-img"
                  width="800"
                  height="450"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </v-col>

            <v-col cols="12" md="6">
              <div class="ps-md-5">
                <span class="section-eyebrow mb-3">Our Approach</span>
                <h2 class="font-serif text-h4 text-forest mb-4" style="line-height: 1.26;">
                  Hospitality is ministry, stewardship and a way of life.
                </h2>
                <p class="text-body-1 text-muted mb-4" style="color: #4A4D49; line-height: 1.7;">
                  JAYS is a network of Christian family homes, curated and vetted, where guests are welcomed as family with respect, dignity and clear boundaries. We are not a hotel, an Airbnb or a couch-surfing platform but real homes, warmly opened to guests and held to professional standards of cleanliness, safety and care.
                </p>
                <p class="text-body-1 text-muted mb-5" style="color: #4A4D49; line-height: 1.7;">
                  So, whether you have a heart for welcoming others into your home or are a traveller seeking authentic Christian hospitality, JAYS provides a space where faith, friendship and meaningful connections enrich every stay.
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
        <div class="mb-6 text-center text-md-left">
          <span class="section-eyebrow mb-2">Community</span>
          <h2 class="font-serif text-h4 text-forest mb-1">Who JAYS is for</h2>
          <p class="text-body-2 text-muted mb-0" style="color: #6B6F69;">Two sides of one table.</p>
        </div>

        <v-row>
          <v-col cols="12" md="6">
            <v-card v-reveal class="jays-card jays-card-interactive who-card overflow-hidden h-100 d-flex flex-column">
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
              <div class="pa-6 pa-md-7 flex-grow-1">
                <span class="who-role-pill mb-2">For Travellers &amp; Teams</span>
                <h3 class="font-serif text-h5 text-forest mb-2">Guests</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #4A4D49; line-height: 1.65;">
                  International Christian travellers, mission teams and faith-based organisations, and Christian professionals and families, for short and medium stays.
                </p>
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="6">
            <v-card v-reveal="80" class="jays-card jays-card-interactive who-card overflow-hidden h-100 d-flex flex-column">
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
              <div class="pa-6 pa-md-7 flex-grow-1">
                <span class="who-role-pill who-role-pill-sage mb-2">For Christian Families</span>
                <h3 class="font-serif text-h5 text-forest mb-2">Hosts</h3>
                <p class="text-body-2 text-muted mb-0" style="color: #4A4D49; line-height: 1.65;">
                  Christian families, mission-minded households and faith-aligned property owners whose homes are committed to safety, dignity and hospitality excellence.
                </p>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </div>
    </section>

    <!-- SECTION 4: REFERRAL BAND (CTA) -->
    <section v-reveal class="px-4 px-md-8 py-8 mb-6">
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
            <h2 class="font-serif text-h4 text-md-h3 mb-3 cta-text-shadow" style="color: #FFFFFF !important; font-weight: 700;">
              Open your home to the world.
            </h2>
            <p class="text-body-1 mb-6 cta-text-shadow" style="line-height: 1.6; color: rgba(255,255,255,0.96);">
              We are growing carefully, one trusted family at a time. Request access and our team will walk you through the application and onboarding personally.
            </p>
            <v-btn
              to="/request-access"
              rounded="pill"
              size="large"
              variant="flat"
              class="text-none font-weight-bold px-8 cta-orange-btn"
            >
              Request access
            </v-btn>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <PublicFooter />
  </div>
</template>

<script setup>
import PublicHeader from '@/components/PublicHeader.vue'
import PublicFooter from '@/components/PublicFooter.vue'
import HeroCarousel from '@/components/HeroCarousel.vue'
import FeatureCarousel from '@/components/FeatureCarousel.vue'
import IMAGES from '@/config/images'

const staySlides = [
  {
    id: 'seat-at-table',
    tabLabel: 'A seat at the table',
    eyebrow: 'Authentic Connections',
    title: 'A seat at the table',
    description:
      'Normal family life, not staged hospitality. Home-cooked meals, unhurried evenings, and real conversation around a living table.',
    image: IMAGES.staySeatAtTable,
    alt: 'Hosts and guests smiling together over a shared family meal',
    cutout: true,
    ctaText: 'Discover more',
    ctaTo: '/our-story',
  },
  {
    id: 'culture-shared',
    tabLabel: 'A culture, shared',
    eyebrow: 'Community-Driven Experiences',
    title: 'A culture, shared',
    description:
      'Cultural immersion, not hotel impersonation. Host and guest adapt to each other with curiosity, warmth, and mutual respect.',
    image: IMAGES.stayCultureShared,
    alt: 'Kenyan hosts and international guests laughing and sharing culture',
    cutout: true,
    ctaText: 'Discover more',
    ctaTo: '/our-story',
  },
  {
    id: 'safe-and-cared-for',
    tabLabel: 'Safe and cared for',
    eyebrow: 'Trusted & Vetted Homes',
    title: 'Safe and cared for',
    description:
      'Every home is personally vetted and approved, with clear expectations and thoughtful support before you even arrive.',
    image: IMAGES.staySafeCaredFor,
    alt: 'JAYS host coordinator welcoming guests with clear guidance and care',
    cutout: true,
    ctaText: 'Request access',
    ctaTo: '/request-access',
  },
]
</script>

<style scoped>
.section-eyebrow {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: rgba(242, 140, 40, 0.14);
  color: #a85a38;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.how-it-works-card {
  border-radius: 26px !important;
  background: linear-gradient(145deg, #fffdf9 0%, #f5ecdc 100%) !important;
  border: 1px solid rgba(41, 76, 64, 0.12) !important;
  box-shadow: 0 12px 34px rgba(41, 76, 64, 0.06) !important;
}

.how-it-works-img-wrap {
  aspect-ratio: 4 / 3;
  box-shadow: 0 10px 26px rgba(41, 76, 64, 0.12);
}

.who-card {
  border-radius: 22px !important;
  background-color: #fffdf9 !important;
  border: 1px solid rgba(41, 76, 64, 0.1) !important;
}

.who-role-pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: rgba(242, 140, 40, 0.14);
  color: #a85a38;
}

.who-role-pill-sage {
  background-color: rgba(41, 76, 64, 0.1);
  color: #294c40;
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
  min-height: 300px;
  display: flex;
  align-items: center;
  border-radius: 26px !important;
}

.cta-orange-btn {
  background: linear-gradient(135deg, #f28c28 0%, #df6e1c 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 8px 20px rgba(223, 110, 28, 0.35);
}

@media (hover: hover) {
  .cta-orange-btn:hover {
    background: linear-gradient(135deg, #df6e1c 0%, #a85a38 100%) !important;
    color: #ffffff !important;
  }
}

.cta-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
  opacity: 1;
}

.cta-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.54) 0%,
    rgba(0, 0, 0, 0.25) 55%,
    rgba(0, 0, 0, 0.08) 100%
  );
}

.cta-text-shadow {
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
}
</style>

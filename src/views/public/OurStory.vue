<template>
  <div class="our-story-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-6 py-md-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 1200px;">
        <!-- PAGE INTRO CARD -->
        <v-card
          class="mb-8 pa-6 pa-sm-8 pa-md-10 position-relative overflow-hidden story-warm-card"
          style="border-radius: 20px;"
        >
          <!-- Top-left botanical sprig -->
          <svg
            width="90"
            height="70"
            viewBox="0 0 90 70"
            fill="none"
            aria-hidden="true"
            style="position: absolute; top: 0; left: 0; pointer-events: none; opacity: 0.45;"
          >
            <path d="M4 66C14 44 28 24 52 8" stroke="#A8B6A0" stroke-width="1.6" stroke-linecap="round" />
            <path d="M18 46C8 36 6 22 14 14C22 22 24 36 18 46Z" fill="#C4D0BC" />
            <path d="M32 28C22 18 22 6 32 2C38 10 38 22 32 28Z" fill="#C4D0BC" />
            <path d="M26 38C38 38 48 32 54 22C42 22 32 28 26 38Z" fill="#C4D0BC" />
            <path d="M44 16C56 16 68 10 74 2C62 2 50 8 44 16Z" fill="#C4D0BC" />
          </svg>

          <!-- Top-right forest & orange ribbon wave -->
          <svg
            width="160"
            height="110"
            viewBox="0 0 160 110"
            fill="none"
            aria-hidden="true"
            class="d-none d-sm-block"
            style="position: absolute; top: 0; right: 0; pointer-events: none;"
          >
            <path d="M38 0C68 34 114 36 160 92V0H38Z" fill="#F5931E" />
            <path d="M62 0C92 26 126 30 160 68V0H62Z" fill="#183B2E" />
            <path d="M22 0C56 42 112 32 160 80" stroke="#F5931E" stroke-width="2" fill="none" />
          </svg>

          <!-- Bottom-left forest & orange ribbon wave -->
          <svg
            width="160"
            height="90"
            viewBox="0 0 160 90"
            fill="none"
            aria-hidden="true"
            class="d-none d-sm-block"
            style="position: absolute; bottom: 0; left: 0; pointer-events: none;"
          >
            <path d="M0 16C34 52 78 54 112 90H0V16Z" fill="#F5931E" />
            <path d="M0 36C28 62 66 64 96 90H0V36Z" fill="#183B2E" />
            <path d="M0 24C44 64 96 54 134 90" stroke="#F5931E" stroke-width="2" fill="none" />
          </svg>

          <!-- Bottom-right botanical sprig -->
          <svg
            width="95"
            height="80"
            viewBox="0 0 95 80"
            fill="none"
            aria-hidden="true"
            style="position: absolute; bottom: 0; right: 0; pointer-events: none; opacity: 0.45;"
          >
            <path d="M88 76C72 54 54 34 32 14" stroke="#A8B6A0" stroke-width="1.6" stroke-linecap="round" />
            <path d="M72 58C84 48 88 34 80 24C70 32 68 46 72 58Z" fill="#C4D0BC" />
            <path d="M56 38C66 28 68 14 58 6C50 16 48 30 56 38Z" fill="#C4D0BC" />
            <path d="M62 48C48 48 36 42 30 32C44 32 56 38 62 48Z" fill="#C4D0BC" />
            <path d="M44 26C32 26 20 20 14 10C26 10 38 16 44 26Z" fill="#C4D0BC" />
          </svg>

          <v-row align="center" class="position-relative" style="z-index: 1;">
            <v-col cols="12" md="8">
              <div
                class="d-inline-flex align-center ga-2 px-3 py-1 rounded-pill mb-3 text-caption font-weight-medium"
                style="background: #FBF1DF; color: #183B2E;"
              >
                <span style="display: inline-block; width: 18px; height: 2.5px; background: #FF7A00; border-radius: 99px;" />
                <span>Our Journey</span>
              </div>

              <div class="mb-4">
                <div class="d-inline-block">
                  <h1 class="font-serif mb-0" style="font-size: clamp(1.9rem, 4vw, 2.75rem); font-weight: 700; line-height: 1.12; color: #0E2F24;">
                    How JAYS began
                  </h1>
                  <svg
                    viewBox="0 0 280 14"
                    fill="none"
                    aria-hidden="true"
                    style="display: block; width: 92%; height: 12px; margin-top: 2px;"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 10C72 1 170 6 276 3C180 10 80 7 2 12Z"
                      fill="#FF7A00"
                      stroke="#FF7A00"
                      stroke-width="1.6"
                      stroke-linecap="round"
                    />
                  </svg>
                </div>
              </div>

              <p class="text-body-1 font-weight-medium mb-3" style="color: #183B2E; font-size: 17px; line-height: 1.55;">
                From discovering our passions to creating a place of belonging.
              </p>
              <p class="text-body-2 mb-0" style="color: #4A4D49; line-height: 1.7; font-size: 15px; max-width: 660px;">
                JAYS exists to offer hospitality that feels like home, held to professional standards of care, safety and service. We believe hospitality is ministry, stewardship and enterprise combined.
              </p>
            </v-col>

            <v-col cols="12" md="4" class="d-flex justify-center justify-md-end mt-4 mt-md-0">
              <!-- House, tree, orange pathway & 3 spark rays SVG -->
              <svg
                width="210"
                height="155"
                viewBox="0 0 210 155"
                fill="none"
                aria-hidden="true"
                style="max-width: 100%; height: auto;"
              >
                <!-- 3 orange tapered teardrop spark rays -->
                <path d="M40 44L25 38C23 37 24 33 27 34L40 42Z" fill="#FF7A00" />
                <path d="M46 34L33 21C31 19 34 16 37 18L47 32Z" fill="#FF7A00" />
                <path d="M56 28L51 12C50 9 54 8 56 11L58 27Z" fill="#FF7A00" />

                <!-- Tree behind right side of house -->
                <ellipse cx="166" cy="64" rx="20" ry="26" fill="#7D9668" />
                <ellipse cx="172" cy="46" rx="14" ry="16" fill="#8DA678" />
                <rect x="163" y="76" width="5" height="36" rx="2" fill="#214233" />
                <path d="M166 90L174 82" stroke="#214233" stroke-width="2" stroke-linecap="round" />

                <!-- House body & roof -->
                <path d="M52 70L100 32L148 70" stroke="#214233" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M62 66V110H138V66" fill="#FDFBF7" stroke="#214233" stroke-width="2.5" stroke-linejoin="round" />
                <!-- 4-pane window -->
                <rect x="91" y="66" width="8" height="8" rx="1" fill="#4E6E58" />
                <rect x="101" y="66" width="8" height="8" rx="1" fill="#4E6E58" />
                <rect x="91" y="76" width="8" height="8" rx="1" fill="#4E6E58" />
                <rect x="101" y="76" width="8" height="8" rx="1" fill="#4E6E58" />

                <!-- Ground hills -->
                <path d="M22 120C46 108 72 108 92 114" stroke="#4E6E58" stroke-width="2.5" stroke-linecap="round" />
                <path d="M114 114C140 106 168 108 192 120" stroke="#4E6E58" stroke-width="2.5" stroke-linecap="round" />

                <!-- Curving orange pathway -->
                <path
                  d="M92 114C116 118 118 130 88 140C114 136 132 124 108 114Z"
                  fill="#FF8A1E"
                />
                <path
                  d="M94 114C122 117 128 128 82 142C76 144 96 146 108 142C136 132 134 117 104 114Z"
                  fill="#FF8A1E"
                />
              </svg>
            </v-col>
          </v-row>
        </v-card>

        <!-- FOUNDERS & SPARK SECTION -->
        <v-row class="mb-8 align-stretch">
          <v-col cols="12" md="5">
            <div
              class="story-photo-wrap rounded-xl overflow-hidden h-100"
              style="background-color: var(--color-sage); border: 1px solid #E4DCCD; box-shadow: 0 4px 16px rgba(41, 76, 64, 0.05);"
            >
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
            <v-card
              class="pa-6 pa-md-8 h-100 d-flex flex-column justify-center position-relative overflow-hidden story-warm-card"
            >
              <!-- Top-left organic wave -->
              <svg
                width="140"
                height="72"
                viewBox="0 0 140 72"
                fill="none"
                aria-hidden="true"
                style="position: absolute; top: 0; left: 0; pointer-events: none; z-index: 0;"
              >
                <path
                  d="M0 0H126C108 24 84 26 56 36C28 46 14 58 0 72V0Z"
                  fill="#FAD5A5"
                />
              </svg>

              <!-- Bottom-right organic wave -->
              <svg
                width="200"
                height="96"
                viewBox="0 0 200 96"
                fill="none"
                aria-hidden="true"
                style="position: absolute; bottom: 0; right: 0; pointer-events: none; z-index: 0;"
              >
                <path
                  d="M200 96H18C44 64 78 58 118 44C154 32 178 14 200 0V96Z"
                  fill="#FAD5A5"
                />
              </svg>

              <div class="position-relative" style="z-index: 1;">
                <div class="mb-4">
                  <div class="d-inline-block">
                    <h3 class="font-serif mb-0 d-inline-block position-relative" style="font-size: 2rem; font-weight: 700; line-height: 1.1; color: #0E2F24;">
                      The Spark
                      <!-- 3 orange tapered teardrop spark rays tight to the 'k' -->
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 28 28"
                        fill="none"
                        aria-hidden="true"
                        style="position: absolute; top: -6px; right: -20px;"
                      >
                        <path d="M4 15L6 3.5C6.4 1.5 9.6 2 9.2 4.2L5.5 15.2Z" fill="#FF7A00" />
                        <path d="M10 18L19.5 9.5C21 8 23.2 10.5 21.5 12L11 19Z" fill="#FF7A00" />
                        <path d="M12 22L23.5 19.5C25.5 19 26.2 22.2 24 22.8L12.2 23.2Z" fill="#FF7A00" />
                      </svg>
                    </h3>
                    <!-- Smooth tapered swoosh underline matching heading width -->
                    <svg
                      viewBox="0 0 180 16"
                      fill="none"
                      aria-hidden="true"
                      style="display: block; width: 100%; height: 14px; margin-top: 2px;"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 12C38 1 92 10 178 4C112 13 46 6 2 14Z"
                        fill="#FF7A00"
                        stroke="#FF7A00"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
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
              </div>
            </v-card>
          </v-col>
        </v-row>

        <!-- THE NAME AND THE MARK & A GREATER PURPOSE (BELOW IMAGE) -->
        <v-row class="mb-10 align-stretch">
          <v-col cols="12" md="7">
            <v-card class="pa-6 pa-md-8 h-100 story-warm-card">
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
        <div class="mb-10 mx-auto" style="max-width: 920px;">
          <div class="text-center mb-5">
            <div class="d-inline-block">
              <h2 class="font-serif mb-0 d-inline-block position-relative" style="font-size: 1.75rem; font-weight: 700; line-height: 1.1; color: #0E2F24;">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  style="position: absolute; top: -6px; left: -22px;"
                >
                  <path d="M24 15L22 3.5C21.6 1.5 18.4 2 18.8 4.2L22.5 15.2Z" fill="#FF7A00" />
                  <path d="M18 18L8.5 9.5C7 8 4.8 10.5 6.5 12L17 19Z" fill="#FF7A00" />
                  <path d="M16 22L4.5 19.5C2.5 19 1.8 22.2 4 22.8L15.8 23.2Z" fill="#FF7A00" />
                </svg>
                What we hold to
              </h2>
              <svg
                viewBox="0 0 240 16"
                fill="none"
                aria-hidden="true"
                style="display: block; width: 100%; height: 12px; margin-top: 2px;"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 12C58 2 140 12 236 4C160 14 72 6 4 14Z"
                  fill="#FF7A00"
                  stroke="#FF7A00"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          </div>

          <v-row dense>
            <v-col
              v-for="(val, idx) in valuesList"
              :key="idx"
              cols="12"
              sm="6"
              md="4"
              class="pa-2"
            >
              <v-card class="pa-4 h-100 text-center d-flex flex-column align-center justify-center position-relative overflow-hidden story-warm-card">
                <!-- Top-left corner accent -->
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  style="position: absolute; top: 0; left: 0; pointer-events: none;"
                >
                  <path d="M0 0H36C18 4 6 16 0 36V0Z" :fill="val.cornerColor" />
                </svg>

                <v-avatar size="40" :color="val.circleBg" class="mb-2">
                  <v-icon size="20" color="#0E2F24">{{ val.icon }}</v-icon>
                </v-avatar>
                <h3 class="font-serif text-subtitle-2 font-weight-bold mb-1" style="color: #0E2F24;">{{ val.title }}</h3>
                <p class="text-caption mb-2" style="color: #4A4D49; line-height: 1.45; font-size: 12.5px;">
                  {{ val.desc }}
                </p>

                <div style="width: 28px; height: 2px; background: #FF7A00; border-radius: 99px;" />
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
    icon: 'mdi-account-group-outline',
    circleBg: '#DCE6D5',
    cornerColor: '#183B2E',
  },
  {
    title: 'Faith with wisdom',
    desc: 'Christian values, expressed with sensitivity and integrity.',
    icon: 'mdi-cross',
    circleBg: '#FCE1C2',
    cornerColor: '#F58220',
  },
  {
    title: 'Stewardship',
    desc: 'Homes, relationships, finances and trust, managed responsibly.',
    icon: 'mdi-handshake-outline',
    circleBg: '#DCE6D5',
    cornerColor: '#183B2E',
  },
  {
    title: 'Cultural respect',
    desc: 'Host and guest adapt to one another.',
    icon: 'mdi-web',
    circleBg: '#FCE1C2',
    cornerColor: '#F58220',
  },
  {
    title: 'Excellence',
    desc: 'Cleanliness, safety and professionalism are never optional.',
    icon: 'mdi-star-outline',
    circleBg: '#DCE6D5',
    cornerColor: '#183B2E',
  },
  {
    title: 'Accountability',
    desc: 'Clear standards, agreements and oversight.',
    icon: 'mdi-shield-check-outline',
    circleBg: '#FCE1C2',
    cornerColor: '#F58220',
  },
]
</script>

<style scoped>
.object-cover {
  object-fit: cover;
}

.story-warm-card {
  background: linear-gradient(145deg, #FCF7EE 0%, #F5ECDC 100%) !important;
  border: 1px solid #DFD4BF !important;
  border-radius: 18px !important;
  box-shadow: 0 4px 16px rgba(41, 76, 64, 0.05) !important;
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

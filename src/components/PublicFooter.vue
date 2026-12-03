<template>
  <footer class="jays-footer mt-auto" role="contentinfo">
    <div class="jays-footer-inner mx-auto px-5 px-md-8 pt-10 pb-6" style="max-width: 1200px">
      <v-row class="pb-8" align="start">
        <!-- Brand Block -->
        <v-col cols="12" md="4" class="mb-6 mb-md-0 pr-md-6">
          <div class="d-flex flex-wrap align-center ga-3 mb-3">
            <router-link to="/" class="d-inline-flex align-center text-decoration-none footer-brand-link">
              <img
                :src="IMAGES.footerLogo"
                alt="JAYS Homestays"
                height="58"
                class="footer-logo-img"
              />
            </router-link>
            <span class="footer-logo-divider" aria-hidden="true" />
            <span class="footer-partner-badge d-inline-flex align-center">
              <img
                :src="IMAGES.brandingPartnerLogo"
                alt="BIG OUTSOURCING"
                height="24"
                style="object-fit: contain; display: block;"
              />
            </span>
          </div>
          <p class="footer-tagline mb-2">More Than a Stay. A Shared Life.</p>
          <p class="footer-desc mb-0">
            A curated network of Christian family homes across Kenya offering warm, dignified hospitality.
          </p>
        </v-col>

        <!-- 4 Link Columns (2x2 on mobile) -->
        <v-col cols="12" md="8">
          <v-row>
            <v-col cols="6" sm="3" class="mb-4 mb-sm-0">
              <h3 class="footer-col-title mb-2">Explore</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/" class="footer-link jays-underline-link">Home</router-link>
                </li>
                <li>
                  <router-link to="/#how-it-works" class="footer-link jays-underline-link">How it works</router-link>
                </li>
                <li>
                  <router-link to="/our-story" class="footer-link jays-underline-link">Our story</router-link>
                </li>
              </ul>
            </v-col>

            <v-col cols="6" sm="3" class="mb-4 mb-sm-0">
              <h3 class="footer-col-title mb-2">Join &amp; Stay</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/request-access" class="footer-link jays-underline-link">Request access</router-link>
                </li>
                <li>
                  <router-link to="/login" class="footer-link jays-underline-link">Sign in</router-link>
                </li>
                <li>
                  <router-link to="/join" class="footer-link jays-underline-link">Join with invite</router-link>
                </li>
              </ul>
            </v-col>

            <v-col cols="6" sm="3">
              <h3 class="footer-col-title mb-2">Connect</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/contact" class="footer-link jays-underline-link">Contact us</router-link>
                </li>
                <li>
                  <a href="mailto:info@jayshomely.com" class="footer-link jays-underline-link">
                    info@jayshomely.com
                  </a>
                </li>
                <li>
                  <a href="tel:+254780671223" class="footer-link jays-underline-link">
                    +254 780 671 223
                  </a>
                </li>
              </ul>
            </v-col>

            <v-col cols="6" sm="3">
              <h3 class="footer-col-title mb-2">Legal</h3>
              <ul class="footer-links list-unstyled ma-0 pa-0">
                <li>
                  <router-link to="/privacy" class="footer-link jays-underline-link">Privacy policy</router-link>
                </li>
                <li>
                  <router-link to="/terms" class="footer-link jays-underline-link">Terms of use</router-link>
                </li>
              </ul>
            </v-col>
          </v-row>
        </v-col>
      </v-row>

      <!-- Bottom Bar -->
      <div class="footer-bottom pt-5 d-flex flex-wrap align-center justify-space-between ga-3">
        <span class="footer-copy">
          &copy; {{ currentYear }} JAYS Homestays. All rights reserved.
        </span>

        <div class="d-flex align-center ga-4 flex-wrap">
          <div class="d-flex align-center ga-2 footer-legal-inline">
            <router-link to="/privacy" class="footer-bottom-link">Privacy</router-link>
            <span aria-hidden="true">&middot;</span>
            <router-link to="/terms" class="footer-bottom-link">Terms</router-link>
          </div>

          <button
            type="button"
            class="back-to-top-btn d-inline-flex align-center ga-1"
            aria-label="Back to top"
            @click="scrollToTop"
          >
            <span>Back to top</span>
            <v-icon icon="mdi-arrow-up" size="16" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { IMAGES } from '../config/images'

const currentYear = new Date().getFullYear()

function scrollToTop() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
}
</script>

<style scoped>
.jays-footer {
  background-color: #294c40;
  color: #f7f1e7;
  width: 100%;
  border-top: 3px solid rgba(242, 140, 40, 0.45);
}

.footer-tagline {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: #f7c948;
  letter-spacing: -0.01em;
}

.footer-logo-img {
  object-fit: contain;
  display: block;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

@media (hover: hover) {
  .footer-brand-link:hover .footer-logo-img {
    transform: translateY(-1px);
    opacity: 0.94;
  }
}

.footer-logo-divider {
  width: 1px;
  height: 30px;
  background-color: rgba(247, 241, 231, 0.25);
}

.footer-partner-badge {
  background-color: rgba(247, 241, 231, 0.94);
  padding: 5px 10px;
  border-radius: 8px;
}

.footer-desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: rgba(247, 241, 231, 0.84);
  max-width: 320px;
}

.footer-col-title {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #a8b6a0;
}

.footer-links li {
  margin-bottom: 0;
}

.footer-link {
  color: rgba(247, 241, 231, 0.92);
  font-size: 14px;
  font-weight: 500;
  min-height: 44px;
  padding: 6px 0;
  transition: color 0.2s ease;
}

.footer-link:hover,
.footer-link:focus-visible {
  color: #ffffff;
}

.footer-bottom {
  border-top: 1px solid rgba(247, 241, 231, 0.16);
}

.footer-copy {
  font-size: 13px;
  color: rgba(247, 241, 231, 0.78);
}

.footer-legal-inline {
  font-size: 13px;
  color: rgba(247, 241, 231, 0.78);
}

.footer-bottom-link {
  color: rgba(247, 241, 231, 0.88);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  transition: color 0.2s ease;
}

.footer-bottom-link:hover,
.footer-bottom-link:focus-visible {
  color: #f7c948;
  text-decoration: underline;
}

.back-to-top-btn {
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(247, 241, 231, 0.28);
  background: rgba(247, 241, 231, 0.08);
  color: #f7f1e7;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

@media (hover: hover) {
  .back-to-top-btn:hover {
    background: #f28c28;
    border-color: #f28c28;
    color: #ffffff;
    transform: translateY(-2px);
  }
}

.back-to-top-btn:focus-visible {
  outline: 2px solid #f7c948;
  outline-offset: 2px;
}

.list-unstyled {
  list-style: none;
}
</style>

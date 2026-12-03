<template>
  <div class="legal-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <main class="px-4 px-md-8 py-8 flex-grow-1">
      <div class="mx-auto" style="max-width: 840px;">
        <v-card class="pa-6 pa-sm-10 jays-card mb-8">
          <div class="text-caption font-weight-bold mb-1" style="color: #A85A38; text-transform: uppercase; letter-spacing: 0.06em;">
            Legal &amp; Governance
          </div>
          <h1 class="font-serif text-h4 text-forest mb-1">{{ pageTitle }}</h1>
          <p class="text-caption mb-6" style="color: #A85A38; font-weight: 600;">
            Version 1.0 | Last updated: December 2026
          </p>

          <!-- PRIVACY POLICY -->
          <div v-if="isPrivacy" class="legal-body text-body-1" style="color: #2D302D; line-height: 1.75;">
            <p>
              JAYS Homestays (jayshomely.com) is a service ministry project of MAPPS Missions Foundation
              (“JAYS”, “we”, “us” or “our”). We treat the privacy and confidentiality of our hosts, guests, referees
              and community members with stewardship and care, and we handle personal data in accordance with Kenya’s Data Protection Act, 2019.
            </p>

            <div class="legal-callout pa-4 rounded-lg my-5">
              <strong>In short:</strong> we collect only what we need to verify applicants and run the service, we never sell your data,
              we keep sensitive documents in private, access-controlled storage, and you can ask to see, correct or delete your information at any time.
            </div>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">1. Information we collect</h2>
            <p>When you request access, apply as a host or use our services, we may collect the following.</p>

            <h3 class="text-subtitle-2 font-weight-bold text-forest mt-4 mb-2">Information you provide</h3>
            <ul class="legal-list mb-4">
              <li><strong>Contact and account details:</strong> your name, phone number and email address.</li>
              <li><strong>Property details:</strong> the neighbourhood of your property.</li>
              <li><strong>Verification documents and payment details:</strong> identification documents, compliance certificates and payment information, where applicable.</li>
              <li><strong>Referral details:</strong> the referee’s name, contact details, relationship to you and church affiliation. If you give us a referee’s details, please make sure they are aware that you have done so.</li>
            </ul>

            <h3 class="text-subtitle-2 font-weight-bold text-forest mt-4 mb-2">Information collected automatically</h3>
            <ul class="legal-list mb-4">
              <li><strong>Technical information:</strong> IP address, browser type and device information.</li>
              <li><strong>Usage information:</strong> your browsing activity on our website.</li>
              <li><strong>Cookies:</strong> which help us improve your experience. Disabling cookies may affect how the website functions.</li>
            </ul>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">2. How we use your information</h2>
            <p>We use personal information to:</p>
            <ul class="legal-list mb-3">
              <li>verify applicants and confirm alignment with JAYS Christian hospitality standards;</li>
              <li>create and manage accounts and bookings, and provide our services;</li>
              <li>communicate with you about your application, account or stay;</li>
              <li>maintain and improve our website and services; and</li>
              <li>meet our legal and regulatory obligations.</li>
            </ul>
            <p>
              Referral details are used strictly for verification and for alignment with JAYS Christian hospitality standards.
              You may opt out of marketing communications at any time.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">3. How we share your information</h2>
            <p>We do not sell, rent or trade personal data. We share information only where necessary, and only to the extent relevant:</p>
            <ul class="legal-list mb-4">
              <li><strong>With hosts,</strong> to facilitate confirmed stays;</li>
              <li><strong>With service providers,</strong> for agreed purposes. They are required to protect the information entrusted to them; and</li>
              <li><strong>Where required by law</strong> or by a competent authority.</li>
            </ul>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">4. Storage, security and retention</h2>
            <p>
              Personal information is stored securely. Access is restricted to authorised JAYS coordination staff and,
              where necessary, authorised service providers. Identification documents and compliance certificates are kept in private, access-controlled storage.
            </p>
            <p>
              No online system is completely secure, and we cannot guarantee absolute security. We retain personal
              information only for as long as it is needed for the purpose it was collected or as required by applicable law.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">5. Your rights</h2>
            <p>Subject to applicable law, you may:</p>
            <ul class="legal-list mb-3">
              <li>request access to the personal information we hold about you;</li>
              <li>request correction or deletion of your personal information;</li>
              <li>object to the processing of your personal information;</li>
              <li>withdraw your consent, where processing relies on it; and</li>
              <li>unsubscribe from marketing communications at any time.</li>
            </ul>
            <p>
              To exercise any of these rights, including requesting deletion of your information, please contact us using the details in section 8.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">6. Third-party links</h2>
            <p>
              Our website may link to external websites. We are not responsible for their content or privacy practices,
              and we encourage you to review their privacy policies.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">7. Changes to this policy</h2>
            <p>
              We may update this policy to reflect changes in our practices or legal requirements. Significant changes will be communicated on our website.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">8. Contact us</h2>
            <p>For privacy questions, concerns or requests, please contact us:</p>

            <div class="legal-contact-box pa-4 rounded-lg mt-3">
              <v-row>
                <v-col cols="12" sm="6">
                  <div class="font-weight-bold text-forest">JAYS Homestays</div>
                  <div>MAPPS Missions Foundation</div>
                  <div>Nairobi, Kenya</div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="font-weight-bold text-forest">Privacy enquiries</div>
                  <div>
                    Email:
                    <a href="mailto:info@jayshomely.com" class="text-forest font-weight-medium">info@jayshomely.com</a>
                  </div>
                  <div>
                    Phone:
                    <a href="tel:+254780671223" class="text-forest font-weight-medium">+254 780 671 223</a>
                  </div>
                  <div>Website: jayshomely.com</div>
                </v-col>
              </v-row>
            </div>
          </div>

          <!-- TERMS AND CONDITIONS -->
          <div v-else class="legal-body text-body-1" style="color: #2D302D; line-height: 1.75;">
            <p>
              Welcome to jayshomely.com, a service ministry project of MAPPS Missions Foundation (“JAYS”, “we”, “us” or “our”).
              These Terms and Conditions govern your use of our website and services. By using them, you agree to be bound by these Terms.
              If you do not agree, please refrain from using our services.
            </p>

            <div class="legal-callout pa-4 rounded-lg my-5">
              <strong>Please note:</strong> JAYS is a platform intermediary that connects vetted Christian homes with vetted guests.
              JAYS does not operate hotels or manage the day-to-day running of private homes.
            </div>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">1. Platform services</h2>
            <p>
              JAYS acts as a platform intermediary connecting vetted Christian homes with vetted guests. We do not operate hotels,
              and we do not manage the day-to-day running of private homes.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">2. Access and responsible use</h2>
            <p>
              Host participation is by referral and invitation only, and is subject to JAYS approval. Guest access is referral-based
              and is likewise subject to JAYS approval. All users must:
            </p>
            <ul class="legal-list mb-3">
              <li>provide accurate and current information;</li>
              <li>protect their account credentials; and</li>
              <li>report any unauthorised access promptly.</li>
            </ul>
            <p>
              The following are prohibited: illegal activity, impersonation, disruption of the website, and the unauthorised
              collection or use of personal information.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">3. Bookings, payments and cancellations</h2>
            <p>
              Booking requests are subject to availability, host acceptance and final JAYS confirmation. Guests must provide
              accurate booking details and pay the agreed fees through JAYS-approved channels. Payment, cancellation and refund
              terms will be communicated before a booking is confirmed.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">4. Host and guest responsibilities</h2>
            <h3 class="text-subtitle-2 font-weight-bold text-forest mt-3 mb-2">Hosts must</h3>
            <ul class="legal-list mb-4">
              <li>maintain accurate property descriptions, pricing and availability calendars;</li>
              <li>honour confirmed bookings;</li>
              <li>comply with Kenyan licensing and other statutory requirements; and</li>
              <li>uphold JAYS health, safety and hygiene standards.</li>
            </ul>

            <h3 class="text-subtitle-2 font-weight-bold text-forest mt-4 mb-2">Hosts and guests must</h3>
            <ul class="legal-list mb-3">
              <li>treat one another with dignity and respect;</li>
              <li>honour personal boundaries and agreed house rules; and</li>
              <li>uphold biblical hospitality.</li>
            </ul>
            <p>JAYS may restrict or suspend access for breaches of these Terms.</p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">5. Intellectual property</h2>
            <p>
              Website content, including text, logos, graphics, images and software, belongs to JAYS, MAPPS Missions Foundation
              or the respective rights holders. Personal, non-commercial use is permitted. Reproduction, modification or distribution
              requires prior permission from the relevant rights holder, except as permitted by law.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">6. Liability and indemnity</h2>
            <p>
              To the extent permitted by law, JAYS is not liable for losses arising from circumstances beyond its reasonable control
              or from the independent acts of hosts or guests.
            </p>
            <p>
              Users are responsible for losses and third-party claims arising from their unlawful conduct, breach of these Terms
              or infringement of the rights of others.
            </p>
            <p>Nothing in these Terms excludes any liability or consumer rights that cannot lawfully be excluded.</p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">7. Privacy</h2>
            <p>
              Personal information is handled in accordance with the JAYS Homestays
              <router-link to="/privacy" class="text-forest font-weight-medium">Privacy Policy</router-link>
              and applicable data protection laws.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">8. Changes to these Terms</h2>
            <p>
              We may update these Terms and will publish revisions on our website. Material changes will be communicated as
              appropriate. Changes do not override the terms of existing confirmed bookings or statutory rights.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">9. Governing law</h2>
            <p>
              These Terms are governed by the laws of Kenya. Disputes should first be addressed through good-faith dialogue and,
              if unresolved, referred to the competent courts of Kenya, subject to applicable law.
            </p>

            <h2 class="font-serif text-h6 text-forest mt-6 mb-2">10. Contact us</h2>
            <p>For questions or concerns about these Terms, please contact us:</p>

            <div class="legal-contact-box pa-4 rounded-lg mt-3">
              <v-row>
                <v-col cols="12" sm="6">
                  <div class="font-weight-bold text-forest">JAYS Homestays</div>
                  <div>MAPPS Missions Foundation</div>
                  <div>Nairobi, Kenya</div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="font-weight-bold text-forest">General enquiries</div>
                  <div>
                    Email:
                    <a href="mailto:info@jayshomely.com" class="text-forest font-weight-medium">info@jayshomely.com</a>
                  </div>
                  <div>
                    Phone:
                    <a href="tel:+254780671223" class="text-forest font-weight-medium">+254 780 671 223</a>
                  </div>
                  <div>Website: jayshomely.com</div>
                </v-col>
              </v-row>
            </div>
          </div>
        </v-card>
      </div>
    </main>

    <PublicFooter />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PublicHeader from '@/components/PublicHeader.vue'
import PublicFooter from '@/components/PublicFooter.vue'

const route = useRoute()
const isPrivacy = computed(() => route.path === '/privacy')
const pageTitle = computed(() => (isPrivacy.value ? 'Privacy Policy' : 'Terms and Conditions'))
</script>

<style scoped>
.legal-callout {
  background-color: #f4ece0;
  border-left: 4px solid #a85a38;
  color: #2d302d;
}

.legal-contact-box {
  background-color: #f4ece0;
  border-left: 4px solid #294c40;
  color: #2d302d;
}

.legal-list {
  padding-left: 22px;
}

.legal-list li {
  margin-bottom: 6px;
}
</style>

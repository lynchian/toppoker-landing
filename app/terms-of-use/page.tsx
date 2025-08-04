import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 pt-32">
        <div className="max-w-3xl mx-auto space-y-8">
          <Button
            asChild
            className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl"
          >
            <Link href="/">Back to Home</Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">Terms of Use</h1>
          <p className="text-gray-400 text-center text-sm">Last updated: 2 August 2025</p>
          <div className="space-y-6 text-gray-300">
            <p>
              Welcome to ZipPoker! These Terms of Use ("Terms") govern your access to and use of the ZipPoker website,
              products, and services (collectively, the "Service"). By accessing or using the Service, you agree to be
              bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
            </p>

            <h2 className="text-2xl font-bold text-white">1. Accounts</h2>
            <p>
              When you create an account with us, you must provide us with information that is accurate, complete, and
              current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate
              termination of your account on our Service.
            </p>
            <p>
              You are responsible for safeguarding the password that you use to access the Service and for any
              activities or actions under your password, whether your password is with our Service or a third-party
              Service.
            </p>
            <p>
              You agree not to disclose your password to any third party. You must notify us immediately upon becoming
              aware of any breach of security or unauthorized use of your account.
            </p>

            <h2 className="text-2xl font-bold text-white">2. Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are and will remain the exclusive
              property of ZipPoker and its licensors. The Service is protected by copyright, trademark, and other laws
              of both the Country and foreign countries. Our trademarks and trade dress may not be used in connection
              with any product or service without the prior written consent of ZipPoker.
            </p>

            <h2 className="text-2xl font-bold text-white">3. Links To Other Web Sites</h2>
            <p>
              Our Service may contain links to third-party web sites or services that are not owned or controlled by
              ZipPoker.
            </p>
            <p>
              ZipPoker has no control over, and assumes no responsibility for, the content, privacy policies, or
              practices of any third party web sites or services. You further acknowledge and agree that ZipPoker shall
              not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be
              caused by or in connection with use of or reliance on any such content, goods or services available on or
              through any such web sites or services.
            </p>
            <p>
              We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites
              or services that You visit.
            </p>

            <h2 className="text-2xl font-bold text-white">4. Termination</h2>
            <p>
              We may terminate or suspend your account immediately, without prior notice or liability, for any reason
              whatsoever, including without limitation if you breach the Terms.
            </p>
            <p>
              Upon termination, your right to use the Service will immediately cease. If you wish to terminate your
              account, you may simply discontinue using the Service.
            </p>

            <h2 className="text-2xl font-bold text-white">5. Limitation Of Liability</h2>
            <p>
              Notwithstanding any damages that You might incur, the entire liability of the Company and any of its
              suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be
              limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased
              anything through the Service.
            </p>
            <p>
              To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be
              liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not
              limited to, damages for loss of profits, loss of data or other information, for business interruption, for
              personal injury, loss of privacy arising out of or in any way related to the use of or inability to use
              the Service, third-party software and/or third-party hardware used with the Service, or otherwise in
              connection with any provision of this Terms), even if the Company or any supplier has been advised of the
              possibility of such damages and even if the remedy fails of its essential purpose.
            </p>

            <h2 className="text-2xl font-bold text-white">6. "AS IS" and "AS AVAILABLE" Disclaimer</h2>
            <p>
              The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty
              of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on
              behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims
              all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including
              all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement,
              and warranties that may arise out of course of dealing, course of performance, usage or trade practice.
              Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no
              representation of any kind that the Service will meet Your requirements, achieve any intended results, be
              compatible or work with any other software, applications, systems or services, operate without
              interruption, meet any performance or reliability standards or be error free or that any errors or defects
              can or will be corrected.
            </p>

            <h2 className="text-2xl font-bold text-white">7. Governing Law</h2>
            <p>
              The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the
              Service. Your use of the Application may also be subject to other local, state, national, or international
              laws.
            </p>

            <h2 className="text-2xl font-bold text-white">8. Disputes Resolution</h2>
            <p>
              If You have any concern or dispute about the Service, You agree to first try to resolve the dispute
              informally by contacting the Company.
            </p>

            <h2 className="text-2xl font-bold text-white">9. For European Union (EU) Users</h2>
            <p>
              If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the
              country in which you are resident.
            </p>

            <h2 className="text-2xl font-bold text-white">10. United States Legal Compliance</h2>
            <p>
              You represent and warrant that (i) You are not located in a country that is subject to the United States
              government embargo, or that has been designated by the United States government as a "terrorist
              supporting" country, and (ii) You are not listed on any United States government list of prohibited or
              restricted parties.
            </p>

            <h2 className="text-2xl font-bold text-white">11. Severability and Waiver</h2>
            <h3 className="text-xl font-semibold text-white">Severability</h3>
            <p>
              If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and
              interpreted to accomplish the objectives of such provision to the greatest extent possible under
              applicable law and the remaining provisions will continue in full force and effect.
            </p>
            <h3 className="text-xl font-semibold text-white">Waiver</h3>
            <p>
              Except as provided herein, the failure to exercise a right or to require performance of an obligation
              under these Terms shall not affect a party's ability to exercise such right or require such performance at
              any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
            </p>

            <h2 className="text-2xl font-bold text-white">12. Translation Disclaimer</h2>
            <p>
              These Terms of Use may have been translated. You agree that the original English text shall prevail in the
              case of a dispute.
            </p>

            <h2 className="text-2xl font-bold text-white">13. Changes to These Terms of Use</h2>
            <p>
              We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision
              is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms
              taking effect. What constitutes a material change will be determined at Our sole discretion.
            </p>
            <p>
              By continuing to access or use Our Service after those revisions become effective, You agree to be bound
              by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the
              website and the Service.
            </p>

            <h2 className="text-2xl font-bold text-white">14. Contact Us</h2>
            <p>If you have any questions about these Terms of Use, You can contact us:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>By email: support@zippoker.com</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

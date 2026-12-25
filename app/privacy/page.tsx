import type { Metadata } from "next";
import LegalPage from "@/app/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Fitness Gym",
  description: "How Fitness Gym collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information Fitness Gym collects when you use this website or enquire about membership, how we use it, and the choices you have. Review and adapt this template with your business details before launch."
      sections={[
        {
          heading: "Information We Collect",
          paragraphs: [
            "When you submit the free intro or membership enquiry form, we collect the details you provide, such as your name, email address, phone number, and fitness goal. If you subscribe to our newsletter, we collect your email address.",
            "Like most websites, our hosting provider may automatically log basic technical information such as browser type, device type, and pages visited. We do not use this information to identify you personally.",
          ],
        },
        {
          heading: "How We Use Your Information",
          paragraphs: [
            "We use your contact details to respond to your enquiry, arrange your free intro session, and — if you join — manage your membership. If you subscribed to the newsletter, we use your email address to send training tips and gym updates; every email includes a way to unsubscribe.",
            "We do not sell your personal information to third parties.",
          ],
        },
        {
          heading: "Sharing And Service Providers",
          paragraphs: [
            "We may share limited information with service providers who help us operate this website and communicate with members, such as website hosting and email services. These providers may only use your information to provide their service to us.",
            "We may disclose information if required by law or to protect the safety of our members, staff, and property.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "This website may use essential cookies required for it to function. If analytics or marketing cookies are added in future, this policy will be updated to describe them and any consent options available to you.",
          ],
        },
        {
          heading: "Data Retention And Security",
          paragraphs: [
            "We keep enquiry and membership information only for as long as needed to provide our services and meet legal obligations. We take reasonable steps to protect your information, but no method of transmission over the internet is completely secure.",
          ],
        },
        {
          heading: "Your Rights",
          paragraphs: [
            "You may ask us to access, correct, or delete the personal information we hold about you, and you may withdraw consent to marketing emails at any time. Contact us using the details below and we will respond within a reasonable timeframe.",
          ],
        },
        {
          heading: "Changes To This Policy",
          paragraphs: [
            "We may update this policy from time to time. The version published on this page is the current version, so please check back periodically.",
          ],
        },
      ]}
    />
  );
}

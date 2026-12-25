import type { Metadata } from "next";
import LegalPage from "@/app/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | Fitness Gym",
  description: "The terms that apply when you use the Fitness Gym website and services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms Of Service"
      intro="These terms apply when you use the Fitness Gym website, book a free intro session, or take part in our training programs. Review and adapt this template with your business details before launch."
      sections={[
        {
          heading: "Using This Website",
          paragraphs: [
            "The content on this website is provided for general information about Fitness Gym, our programs, and our membership options. Prices, schedules, and program details shown here may change; the details confirmed with you directly by our team are the ones that apply to your membership.",
            "You agree not to misuse this website, attempt to disrupt it, or submit false information through its forms.",
          ],
        },
        {
          heading: "Free Intro Sessions",
          paragraphs: [
            "Free intro sessions are subject to availability and must be booked in advance. Please arrive on time and let us know if you need to reschedule. We may limit free intro sessions to one per person.",
          ],
        },
        {
          heading: "Health And Safety",
          paragraphs: [
            "Exercise carries inherent risks. You are responsible for ensuring you are medically fit to participate, and you should consult a medical professional before starting a new training program if you have any health concerns, injuries, or conditions.",
            "Follow coach instructions, use equipment as directed, and tell your coach about any pain, dizziness, or discomfort during training. Content on this website and blog is general education, not medical advice.",
          ],
        },
        {
          heading: "Memberships And Payments",
          paragraphs: [
            "Membership plan features, billing periods, cancellation, and freeze options are confirmed at sign-up. Fees are payable as agreed at the time of joining. If a payment fails, we may pause access until the balance is settled.",
          ],
        },
        {
          heading: "Results",
          paragraphs: [
            "Training outcomes vary from person to person depending on consistency, nutrition, recovery, and individual factors. Testimonials and transformation stories on this website describe individual experiences and are not a guarantee of specific results.",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "The text, images, and design of this website belong to Fitness Gym or its licensors. You may not copy or reuse them commercially without written permission.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "To the extent permitted by law, Fitness Gym is not liable for indirect or consequential losses arising from use of this website. Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          heading: "Changes To These Terms",
          paragraphs: [
            "We may update these terms from time to time. The version published on this page is the current version, so please check back periodically.",
          ],
        },
      ]}
    />
  );
}

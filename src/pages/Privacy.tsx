import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Privacy = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-28 md:pt-36 pb-20 md:pb-28 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">Privacy Policy</h1>
        <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
          <p><strong>Last updated:</strong> [Date]</p>
          <p>SaShaktii Inner Bloom ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or use our services.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Information We Collect</h2>
          <p>We may collect personal information you voluntarily provide, such as your name, email address, and phone number when you fill out forms, subscribe to our newsletter, book a call, or purchase a program.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">How We Use Your Information</h2>
          <p>We use your information to provide and improve our services, communicate with you, send relevant resources, and process transactions. We will never sell your personal information to third parties.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Data Security</h2>
          <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data. You may unsubscribe from our communications at any time.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Contact</h2>
          <p>For privacy-related questions, please contact us at hello@sashaktii.com.</p>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Privacy;

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Terms = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-28 md:pt-36 pb-20 md:pb-28 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">Terms of Service</h1>
        <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
          <p><strong>Last updated:</strong> [Date]</p>
          <p>By accessing and using the SaShaktii Inner Bloom website and services, you agree to be bound by these Terms of Service.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Services</h2>
          <p>SaShaktii provides emotional healing support, coaching, educational programs, and community resources. Our services are not medical, psychological, or therapeutic treatment.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">User Responsibilities</h2>
          <p>You agree to use our services respectfully and in accordance with community guidelines. You are responsible for maintaining the confidentiality of your account.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Intellectual Property</h2>
          <p>All content, frameworks, and materials on this website are the intellectual property of SaShaktii Inner Bloom and may not be reproduced without permission.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Limitation of Liability</h2>
          <p>SaShaktii is not liable for any outcomes resulting from the use of our services. Our work is supportive and educational in nature.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Contact</h2>
          <p>For questions about these terms, please contact us at hello@sashaktii.com.</p>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Terms;

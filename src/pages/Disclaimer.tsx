import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Disclaimer = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-28 md:pt-36 pb-20 md:pb-28 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">Disclaimer</h1>
        <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
          <p><strong>Last updated:</strong> [Date]</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Not Medical Advice</h2>
          <p>SaShaktii Inner Bloom provides emotional healing support and coaching services. We do <strong>not</strong> provide medical advice, diagnosis, or treatment. Our services do not replace the care of licensed medical professionals, fertility specialists, or mental health practitioners.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">No Guarantees</h2>
          <p>We do <strong>not</strong> guarantee pregnancy outcomes or any specific results from our programs, coaching, or resources. Our work focuses on emotional well-being, nervous system regulation, self-worth, and relationship support during the fertility journey.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Mental Health</h2>
          <p>If you are experiencing severe mental health challenges, including clinical depression, anxiety disorders, or suicidal ideation, please seek support from a licensed mental health professional. Our coaching services are supportive and educational — not therapeutic or clinical.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Personal Responsibility</h2>
          <p>By engaging with our services, you acknowledge that you are choosing to participate in emotional healing and personal development work. Results vary and depend on individual circumstances and engagement.</p>
          <h2 className="font-heading text-xl font-semibold text-foreground mt-8">Consult Your Doctor</h2>
          <p>Always consult your medical team for decisions about fertility treatment, medication, or health concerns. SaShaktii is designed to complement — not replace — your medical care.</p>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Disclaimer;

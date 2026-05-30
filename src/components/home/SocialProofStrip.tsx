import { Users, Globe, Award, Star } from "lucide-react";

const items = [
  { icon: Users, stat: "200+", label: "Women Coached" },
  { icon: Globe, stat: "12+", label: "Countries" },
  { icon: Award, stat: "ICF MCC", label: "Certified Coach" },
  { icon: Star, stat: "4.9/5", label: "Client Rating" },
];

export default function SocialProofStrip() {
  return (
    <section className="bg-primary text-primary-foreground py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 text-center">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <item.icon className="w-5 h-5 opacity-80 mb-1" />
              <div className="text-xl md:text-2xl font-heading font-semibold">{item.stat}</div>
              <div className="text-xs uppercase tracking-widest opacity-80">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "The best falafel outside of Tel Aviv.",
    author: "Food Magazine"
  },
  {
    quote: "Crispy, green, and absolutely massive portions.",
    author: "The Daily Eater"
  },
  {
    quote: "I dream about their spicy shatta sauce.",
    author: "Local Guide"
  },
  {
    quote: "The best falafel outside of Tel Aviv.",
    author: "Food Magazine"
  },
  {
    quote: "Crispy, green, and absolutely massive portions.",
    author: "The Daily Eater"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 overflow-hidden bg-bg-dark text-white border-y-[16px] border-brand-orange">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
          className="flex items-center space-x-16 md:space-x-32 px-8"
        >
          {testimonials.map((t, i) => (
            <div key={i} className="flex items-center space-x-8">
              <p className="font-display font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tighter">"{t.quote}"</p>
              <span className="font-sans font-bold text-xl md:text-2xl text-brand-green bg-white px-4 py-2 rounded-full uppercase">— {t.author}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

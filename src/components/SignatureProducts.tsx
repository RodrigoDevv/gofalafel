import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const products = [
  {
    id: '1',
    title: "The Classic Wrap",
    description: "Crispy falafel, hummus, fresh salad, and tahini wrapped in warm flatbread.",
    image: "https://i.pinimg.com/1200x/1e/68/5d/1e685d082d0703be1222adbb21cf4f75.jpg",
    color: "bg-brand-orange",
    price: 7.50
  },
  {
    id: '2',
    title: "The Mezze Bowl",
    description: "A hearty bowl of falafel, quinoa, pickled cabbage, and spicy shatta.",
    image: "https://i.pinimg.com/1200x/9c/75/89/9c75899e9680adcfedae100c8008f6e6.jpg",
    color: "bg-brand-green",
    price: 9.50
  },
  {
    id: '3',
    title: "Loaded Hummus",
    description: "Creamy hummus topped with crispy chickpeas, olive oil, and fresh herbs.",
    image: "https://i.pinimg.com/736x/69/64/10/6964107a8acbd301a44c53ae7519b19f.jpg",
    color: "bg-bg-dark",
    price: 5.50
  }
];

export default function SignatureProducts() {
  const { addToCart } = useCart();

  return (
    <section id="menu" className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
      <div className="mb-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-black text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-text-main dark:text-white"
        >
          Our Menu
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {products.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group flex flex-col relative"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
              className={`relative overflow-hidden rounded-3xl aspect-[4/5] mb-6 ${product.color} p-2`}
            >
              <motion.img 
                src={product.image} 
                alt={product.title}
                className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => addToCart({ id: product.id, name: product.title, price: product.price, image: product.image })}
                className="absolute bottom-6 right-6 w-14 h-14 bg-white text-bg-dark rounded-full flex items-center justify-center shadow-lg hover:bg-brand-orange hover:text-white transition-colors z-10"
                aria-label="Add to Order"
              >
                <Plus size={24} />
              </button>
            </motion.div>
            <div className="px-2 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tight group-hover:text-brand-orange transition-colors dark:text-white">{product.title}</h3>
                <span className="font-display font-bold text-2xl text-brand-green">£{product.price.toFixed(2)}</span>
              </div>
              <p className="font-sans text-lg text-text-main/70 dark:text-white/70 font-medium mb-6 flex-1">{product.description}</p>
              <button
                onClick={() => addToCart({ id: product.id, name: product.title, price: product.price, image: product.image })}
                className="w-full py-4 bg-gray-100 dark:bg-white/10 text-text-main dark:text-white rounded-full font-display font-bold text-lg uppercase tracking-wide hover:bg-brand-green hover:text-white transition-colors"
              >
                Add to Order
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

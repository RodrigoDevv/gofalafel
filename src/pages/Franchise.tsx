import GenericPage from './GenericPage';

export default function Franchise() {
  return (
    <GenericPage 
      title="Franchise" 
      content={
        <>
          <p>Join the plant-based revolution and bring gofalafel to your city.</p>
          <p>We are expanding rapidly and looking for dedicated franchise partners who share our passion for fresh, sustainable, and delicious food.</p>
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">Why Franchise with Us?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Proven business model with high margins.</li>
            <li>Comprehensive training and ongoing support.</li>
            <li>Strong brand identity and marketing materials.</li>
            <li>Access to our exclusive recipes and supply chain.</li>
          </ul>
          <p className="mt-8">Interested? Email us at <a href="mailto:franchise@gofalafel.com" className="text-brand-orange hover:underline">franchise@gofalafel.com</a> for more information.</p>
        </>
      }
    />
  );
}

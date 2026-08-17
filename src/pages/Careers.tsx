import GenericPage from './GenericPage';

export default function Careers() {
  return (
    <GenericPage 
      title="Careers" 
      content={
        <>
          <p>We are always looking for passionate, plant-based enthusiasts to join our growing team.</p>
          <p>At gofalafel, we believe in creating a positive, inclusive, and energetic work environment where everyone can thrive.</p>
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">Current Openings</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Store Manager - London</li>
            <li>Team Member - Manchester</li>
            <li>Prep Chef - Birmingham</li>
          </ul>
          <p className="mt-8">Send your CV to <a href="mailto:careers@gofalafel.com" className="text-brand-orange hover:underline">careers@gofalafel.com</a></p>
        </>
      }
    />
  );
}

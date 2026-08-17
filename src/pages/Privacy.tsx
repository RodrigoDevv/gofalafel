import GenericPage from './GenericPage';

export default function Privacy() {
  return (
    <GenericPage 
      title="Privacy Policy" 
      content={
        <>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you create an account, place an order, or contact customer support. This may include your name, email address, phone number, and payment information.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to process your orders, communicate with you about your account and our services, and improve our website and offerings.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">3. Sharing Your Information</h2>
          <p>We do not share your personal information with third parties except as necessary to fulfill your orders (e.g., payment processors, delivery partners) or as required by law.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">4. Security</h2>
          <p>We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.</p>
        </>
      }
    />
  );
}

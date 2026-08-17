import GenericPage from './GenericPage';

export default function Cookies() {
  return (
    <GenericPage 
      title="Cookie Policy" 
      content={
        <>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">1. What are Cookies?</h2>
          <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">2. How We Use Cookies</h2>
          <p>We use cookies to enhance your browsing experience, analyze site traffic, personalize content, and serve targeted advertisements. We also use essential cookies for the shopping cart and checkout process.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">3. Types of Cookies We Use</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
            <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website.</li>
            <li><strong>Marketing Cookies:</strong> Used to track visitors across websites to display relevant ads.</li>
          </ul>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">4. Managing Cookies</h2>
          <p>You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.</p>
        </>
      }
    />
  );
}

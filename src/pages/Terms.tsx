import GenericPage from './GenericPage';

export default function Terms() {
  return (
    <GenericPage 
      title="Terms of Service" 
      content={
        <>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using the gofalafel website, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">2. Use License</h2>
          <p>Permission is granted to temporarily download one copy of the materials (information or software) on gofalafel's website for personal, non-commercial transitory viewing only.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">3. Disclaimer</h2>
          <p>The materials on gofalafel's website are provided on an 'as is' basis. gofalafel makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          
          <h2 className="text-3xl font-display font-bold text-brand-green mt-8 mb-4">4. Limitations</h2>
          <p>In no event shall gofalafel or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on gofalafel's website.</p>
        </>
      }
    />
  );
}

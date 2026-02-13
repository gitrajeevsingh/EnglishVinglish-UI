import React from 'react';

const TermsOfServicePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
        <p>
          By accessing and using English Vinglish, you agree to these Terms of Service. 
          If you do not agree, please do not use our platform.
        </p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">2. User Account</h2>
        <p>
          - You must provide accurate information when creating an account
          - You are responsible for maintaining the confidentiality of your account
          - You agree to accept responsibility for all activities under your account
        </p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">3. User Conduct</h2>
        <p>
          You agree not to:
          - Use the platform for any illegal or unauthorized purpose
          - Harass, threaten, or violate the rights of other users
          - Attempt to gain unauthorized access to our systems
        </p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
        <p>
          - All content on English Vinglish is protected by copyright
          - Users may not reproduce, distribute, or create derivative works without permission
        </p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
        <p>
          English Vinglish is not liable for:
          - Any direct, indirect, or consequential damages
          - Loss of data or interruption of service
          - Content created or shared by users
        </p>
      </section>
      
      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">6. Modifications to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. 
          Continued use of the platform constitutes acceptance of updated terms.
        </p>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4">7. Contact Information</h2>
        <p>
          For any questions about these Terms of Service, 
          please contact us at support@englishvinglish.com
        </p>
      </section>
    </div>
  );
};

export default TermsOfServicePage;
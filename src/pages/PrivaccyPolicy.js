import React from 'react';
import '../styles/PrivacyPolicy.css'; // Assuming you'll create a corresponding CSS file

function PrivacyPolicyPage() {
  return (
    <div className="privacy-policy-container">
      <header className="privacy-header">
        <h1>Privacy Policy</h1>
        <p className="effective-date">Last Updated: [Insert Date]</p>
      </header>

      <section className="privacy-section">
        <h2>1. Introduction</h2>
        <p>English Vinglish ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="[yourwebsite]">[yourwebsite]</a> and our mobile application (collectively, the "Service").</p>
        
        <p>We comply with the General Data Protection Regulation (EU 2016/679) ("GDPR") and other applicable data protection laws. Personal data refers to any information relating to an identified or identifiable natural person ("Data Subject").</p>
        
        <p>Please read this Privacy Policy carefully. By accessing or using our Service, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our Service.</p>
        
        <p>We reserve the right to modify this Privacy Policy at any time. We will notify you of any changes by updating the "Last Updated" date. Your continued use of the Service after such modifications constitutes your acknowledgment of the modified policy.</p>
      </section>

      <section className="privacy-section">
        <h2>2. Information We Collect</h2>
        <p>We collect several types of information from and about users of our Service, including:</p>
        
        <div className="data-table-container">
          <table className="data-processing-table">
            <thead>
              <tr>
                <th>Purpose of Processing</th>
                <th>Legal Basis (GDPR)</th>
                <th>Data Categories</th>
                <th>Retention Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>User account registration</td>
                <td>Consent (Art. 6(1)(a))</td>
                <td>Full name, email, password</td>
                <td>Until account deletion</td>
              </tr>
              <tr>
                <td>Service provision and order fulfillment</td>
                <td>Contract (Art. 6(1)(b))</td>
                <td>Contact details, payment information, transaction history</td>
                <td>7 years after last transaction</td>
              </tr>
              <tr>
                <td>Customer support</td>
                <td>Legitimate interest (Art. 6(1)(f))</td>
                <td>Contact information, communication content</td>
                <td>3 years after last contact</td>
              </tr>
              <tr>
                <td>Website analytics</td>
                <td>Consent (Art. 6(1)(a))</td>
                <td>Cookies, IP address, device information</td>
                <td>26 months</td>
              </tr>
              <tr>
                <td>Marketing communications</td>
                <td>Consent (Art. 6(1)(a))</td>
                <td>Email address, name</td>
                <td>Until withdrawal of consent</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.1 Automatic Data Collection</h3>
        <p>When you use our Service, we automatically collect:</p>
        <ul>
          <li><strong>Device Information:</strong> IP address, browser type, operating system</li>
          <li><strong>Usage Data:</strong> Pages visited, time spent, navigation paths</li>
          <li><strong>Location Data:</strong> Approximate location derived from IP address</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>3. How We Use Your Information</h2>
        <p>We use the information we collect for the following purposes:</p>
        <ul>
          <li>To provide and maintain our Service</li>
          <li>To process transactions and send order confirmations</li>
          <li>To communicate with you, including responding to inquiries</li>
          <li>To personalize your experience and improve our Service</li>
          <li>To analyze usage trends and optimize our marketing efforts</li>
          <li>To comply with legal obligations and prevent fraudulent activity</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>4. Data Sharing and Disclosure</h2>
        <p>We may share your information with:</p>
        <ul>
          <li><strong>Service Providers:</strong> Payment processors, hosting providers, analytics services</li>
          <li><strong>Business Transfers:</strong> In connection with any merger or sale of company assets</li>
          <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
        </ul>
        <p>We require all third parties to respect your data privacy and only process data for specified purposes.</p>
      </section>

      <section className="privacy-section">
        <h2>5. Your Data Protection Rights</h2>
        <p>Under GDPR, you have the right to:</p>
        <ul>
          <li>Access, update, or delete your personal data</li>
          <li>Rectify inaccurate or incomplete data</li>
          <li>Object to or restrict processing of your data</li>
          <li>Withdraw consent at any time</li>
          <li>Data portability</li>
          <li>Lodge a complaint with a supervisory authority</li>
        </ul>
        <p>To exercise these rights, please contact us at <a href="mailto:help@englishvinglish.com">help@englishvinglish.com</a>.</p>
      </section>

      <section className="privacy-section">
        <h2>6. International Data Transfers</h2>
        <p>Your information may be transferred to and maintained on computers located outside your jurisdiction. We implement appropriate safeguards (such as Standard Contractual Clauses) when transferring data internationally.</p>
      </section>

      <section className="privacy-section">
        <h2>7. Data Security</h2>
        <p>We implement technical and organizational measures to protect your data, including encryption, access controls, and regular security assessments. However, no internet transmission is completely secure.</p>
      </section>

      <section className="privacy-section">
        <h2>8. Children's Privacy</h2>
        <p>Our Service is not intended for children under 16. We do not knowingly collect data from children without parental consent.</p>
      </section>

      <section className="privacy-section">
        <h2>9. Cookies and Tracking Technologies</h2>
        <p>We use cookies and similar technologies to enhance your experience. You can manage cookie preferences through your browser settings.</p>
      </section>

      <section className="privacy-section">
        <h2>10. Contact Information</h2>
        <p>If you have questions about this Privacy Policy, please contact our Data Protection Officer at:</p>
        <address>
          <strong>English Vinglish</strong><br />
          Email: <a href="mailto:help@englishvinglish.com">help@englishvinglish.com</a><br />
          [Physical address if applicable]<br />
          [Phone number if applicable]
        </address>
      </section>
    </div>
  );
}

export default PrivacyPolicyPage;
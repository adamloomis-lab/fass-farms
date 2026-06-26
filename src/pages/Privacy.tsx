import LegalLayout from '../components/LegalLayout'
import { company } from '../data/site'

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" updated="May 2026">
      <p>
        {company.name} (“we,” “us,” or “our”) respects your privacy. This policy explains what
        information we collect through our website, how we use it, and the choices you have.
      </p>

      <h2>Information We Collect</h2>
      <p>
        When you submit our contact form, we collect the information you provide — such as your name,
        email address, phone number, the subject of your inquiry, and your message. We may also
        collect basic, non-identifying analytics about how visitors use our site.
      </p>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>To respond to your beef orders, feed pricing requests, and general questions.</li>
        <li>To provide customer service and follow up on your inquiry.</li>
        <li>To improve our website and the products and services we offer.</li>
      </ul>

      <h2>Sharing Your Information</h2>
      <p>
        We do not sell or rent your personal information. We may share limited information with
        trusted service providers who help us operate our website and respond to inquiries (for
        example, our form and hosting providers), or when required by law.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        Beef orders are fulfilled through Barn2Door and processed at MK Meats; map functionality is
        provided by Google. These services have their own privacy practices, which we encourage you
        to review.
      </p>

      <h2>Your Choices</h2>
      <p>
        You may request that we update or delete the personal information you've shared with us by
        contacting us at <a href={company.emailHref}>{company.email}</a>.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about this policy? Email <a href={company.emailHref}>{company.email}</a> or write to
        us at {company.addressOneLine}.
      </p>
    </LegalLayout>
  )
}

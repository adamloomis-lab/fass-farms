import LegalLayout from '../components/LegalLayout'
import { company } from '../data/site'

export default function Terms() {
  return (
    <LegalLayout title="Terms of Use" updated="May 2026">
      <p>
        Welcome to the {company.name} website. By accessing or using this site, you agree to these
        Terms of Use. If you do not agree, please do not use the site.
      </p>

      <h2>Use of This Website</h2>
      <p>
        This website is provided for general informational purposes about Down Home Beef and A &amp;
        E Feeds. You agree to use it only for lawful purposes and not in any way that could damage or
        impair the site or interfere with others' use of it.
      </p>

      <h2>Products & Orders</h2>
      <p>
        Beef shares are sold by the quarter, half, or whole and are reserved through our online
        ordering partner, Barn2Door. Orders are processed and picked up locally at MK Meats in
        Unadilla, NE. Processing fees are separate. Feed pricing varies with market and freight and
        is provided by quote. Availability and pricing are subject to change.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this site — including text, logos, and images — is the property of
        {' '}{company.name} or its partners and may not be reproduced without permission.
      </p>

      <h2>Disclaimer</h2>
      <p>
        This website is provided “as is.” While we work to keep information accurate and current, we
        make no warranties about the completeness or reliability of the content. Your use of the site
        is at your own risk.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        {company.name} will not be liable for any damages arising from your use of, or inability to
        use, this website.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about these terms? Email <a href={company.emailHref}>{company.email}</a>.
      </p>
    </LegalLayout>
  )
}

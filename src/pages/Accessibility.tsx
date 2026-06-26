import LegalLayout from '../components/LegalLayout'
import { company } from '../data/site'

export default function Accessibility() {
  return (
    <LegalLayout title="Accessibility Statement" updated="June 2026">
      <h2>Our commitment</h2>
      <p>
        {company.name} is committed to making our website accessible to everyone. This site is built
        to WCAG 2.1 Level AA, the standard referenced by the ADA for web accessibility. We review
        and update our accessibility practices on an ongoing basis.
      </p>

      <h2>What we have done</h2>
      <p>
        We have taken the following steps to improve the accessibility of this site for all visitors:
      </p>
      <ul>
        <li>
          Keyboard navigation — skip links allow keyboard and screen reader users to bypass
          navigation and get straight to the main content without tabbing through every menu item.
        </li>
        <li>
          Focus indicators — a visible outline appears on every interactive element when navigated
          by keyboard, so users can always see where they are on the page.
        </li>
        <li>
          Color contrast — text colors meet the 4.5:1 minimum contrast ratio for readability by
          people with low vision.
        </li>
        <li>
          Screen reader labels — all form fields, buttons, and interactive elements have descriptive
          labels so assistive technology can accurately identify their purpose.
        </li>
        <li>
          Motion sensitivity — animations automatically reduce for users who have the Reduce Motion
          preference enabled on their device.
        </li>
      </ul>

      <h2>Report an issue</h2>
      <p>
        If you encounter any accessibility barrier on this site, please contact us and we will
        address it promptly. You can reach us by email at{' '}
        <a href={company.emailHref}>{company.email}</a>. We welcome your feedback and are committed
        to making the information you need available in an accessible format.
      </p>
    </LegalLayout>
  )
}

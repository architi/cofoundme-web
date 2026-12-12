import { Link } from "react-router-dom";
import "./legal.css";

const SITE = {
  name: "CoFoundMe",
  url: "https://cofoundme.in",
  email: "support@cofoundme.in", 
  phone: "(+91)-9650594667", 
  address: "1027/83 Deva Ram Park, Tri nagar,Delhi-110035, India", 
  owner: "Architi Dadhwal", 
  updated: "December 10, 2026",
  trialDays: 7,
  refundWindowDays: 7,
  refundProcessDays: "5-7 business days",
};

function Page({ title, children }) {
  return (
    <main className="legal-page">
      <div className="legal-inner">
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: {SITE.updated}</p>
        {children}
      </div>
    </main>
  );
}

export function About() {
  return (
    <Page title={`About ${SITE.name}`}>
      <p>
        {SITE.name} helps founders and builders find the right people to start
        something with. Create a profile, say what you are building and what you
        are looking for, and connect with potential co-founders.
      </p>
      <h2>What you can do here</h2>
      <ul>
        <li>(a) Build a profile that shows your skills, idea and stage.</li>
        <li>(b) Search for people and send connection requests.</li>
        <li>(c) Message people you connect with, with a premium plan.</li>
      </ul>
      <h2>Who runs it</h2>
      <p>
        {SITE.name} is built and operated by {SITE.owner}, based in Delhi,
        India. Questions? See our <Link to="/contact">contact page</Link>.
      </p>
    </Page>
  );
}

export function Contact() {
  return (
    <Page title="Contact us">
      <p>We reply to every message within 2 business days.</p>
      <h2>Support</h2>
      <p>
        Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <br />
        Phone: {SITE.phone}
        <br />
        Address: {SITE.address}
      </p>
      <h2>Grievance officer</h2>
      <p>
        Name: {SITE.owner}
        <br />
        Designation: Founder and Grievance Officer
        <br />
        Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        <br />
        Phone: {SITE.phone}
        <p>Mon-Sat, 10am-6pm IST</p>
      </p>
      <p>
        For billing or refund questions, include the email address on your
        account and the date of the payment.
      </p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms and conditions">
      <p>
        These terms govern your use of {SITE.name} at {SITE.url}. By creating an
        account or using the site, you agree to them.
      </p>

      <h2>1. Your account</h2>
      <ul>
        <li>(a) You must be at least 18 years old.</li>
        <li>(b) Give accurate information and keep your login details private.</li>
        <li>(c) You are responsible for activity under your account.</li>
      </ul>

      <h2>2. What {SITE.name} provides</h2>
      <p>
        {SITE.name} is a platform to find and connect with potential
        co-founders. We do not guarantee that you will find a co-founder, and we
        are not a party to any agreement between users.
      </p>

      <h2>3. Plans and payments</h2>
      <ul>
        <li>
         (a) Platinum includes a {SITE.trialDays}-day free trial, then renews at
          the price shown on the <Link to="/premium">plans page</Link>.
        </li>
        <li>(b) Diamond is billed at the price shown on the plans page.</li>
        <li>(c)
          Plans renew automatically each billing period until you cancel. Cancel
          anytime from your account; access continues until the end of the
          period you paid for.
        </li>
        <li>(d)
          Payments are processed by Razorpay. We do not store your card or UPI
          details.
        </li>
        <li>(e)
          We will tell you before changing prices. A new price applies from your
          next billing period.
        </li>
      </ul>

      <h2>4. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>(a) Harass, spam or mislead other users.</li>
        <li>(b) Post false profiles, illegal content or content you do not own.</li>
        <li>(c) Scrape the site or interfere with how it works.</li>
      </ul>
      <p>
        We may suspend or remove accounts that break these rules. If we remove a
        paid account for a violation, we may not refund the current period.
      </p>

      <h2>5. Verification badge</h2>
      <p>
        The blue tick on a premium plan shows that the account holder completed
        our verification step. It is not an endorsement of the person or their
        idea.
      </p>

      <h2>6. Liability</h2>
      <p>
        The service is provided as is. To the extent allowed by law, {SITE.name}
        is not liable for losses from your dealings with other users. Our total
        liability to you is limited to the amount you paid us in the last 12
        months.
      </p>

      <h2>7. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts in Delhi have
        jurisdiction.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </Page>
  );
}

export function Privacy() {
  return (
    <Page title="Privacy policy">
      <p>
        This policy explains what {SITE.name} collects, why, and the choices you
        have. It is written with India's Digital Personal Data Protection Act,
        2023 in mind.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>(a) Account details: name, email address, password (stored hashed).</li>
        <li>(b) Profile content you add: skills, idea, links, photo.</li>
        <li>(c) Messages and connection requests you send on the platform.</li>
        <li>(d)
          Payment status from Razorpay (paid or not, plan, date). We do not see
          or store your card, UPI or bank details.
        </li>
        <li>(e)
          Basic usage data such as device type and pages visited, to keep the
          site working.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>(a) To run your account and show your profile to other users.</li>
        <li>
          To deliver messages and send emails about your account, such as
          sign-up confirmation and receipts.
        </li>
        <li>(b) To process subscriptions and prevent fraud.</li>
        <li>(c) To fix bugs and improve the product.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We do not sell your data. We share it only with service providers that
        run the product:
      </p>
      <ul>
        <li>(a) Razorpay, to process payments.</li>
        <li>(b) Amazon Web Services, to send emails.</li>
        <li>(c) Our hosting and database providers.</li>
      </ul>
      <p>We may also share data when the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep your data while your account is active. If you delete your
        account, we remove your profile and messages, except records we must
        keep for tax or legal reasons.
      </p>

      <h2>Your choices</h2>
      <p>
        You can view, correct or delete your data, or withdraw consent, by
        emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We respond
        within 30 days.
      </p>

      <h2>Cookies</h2>
      <p>
        We use cookies only to keep you logged in and to remember basic
        settings.
      </p>

      <h2>Grievances</h2>
      <p>
        Send complaints to {SITE.owner}, Grievance Officer, at{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </Page>
  );
}

export function Refund() {
  return (
    <Page title="Cancellation and refund policy">
      <p>
        {SITE.name} sells digital subscriptions. Nothing is shipped, so there is
        no shipping or delivery policy. Access starts as soon as your plan is
        active.
      </p>

      <h2>Cancel anytime</h2>
      <p>
        You can cancel from your account settings at any time. Your plan stays
        active until the end of the period you already paid for, and you will
        not be charged again.
      </p>

      <h2>Free trial</h2>
      <p>
        The Platinum trial lasts {SITE.trialDays} days. Cancel before it ends
        and you pay nothing.
      </p>

      <h2>Refunds</h2>
      <table className="legal-table">
        <thead>
          <tr>
            <th>Situation</th>
            <th>Refund</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cancelled within {SITE.refundWindowDays} days of a payment</td>
            <td>Full refund</td>
          </tr>
          <tr>
            <td>Cancelled after {SITE.refundWindowDays} days</td>
            <td>No refund for the current period</td>
          </tr>
          <tr>
            <td>Charged twice, or charged after cancelling</td>
            <td>Full refund of the extra charge</td>
          </tr>
          <tr>
            <td>Paid but plan not activated</td>
            <td>Plan activated, or full refund if we cannot fix it</td>
          </tr>
        </tbody>
      </table>

      <h2>How to request a refund</h2>
      <p>
        Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your
        account email and payment date. We review requests within 2 business
        days. Approved refunds go back to the original payment method within{" "}
        {SITE.refundProcessDays}.
      </p>
    </Page>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <nav aria-label="Footer">
          <Link to="/about">About us</Link>
          <Link to="/premium">Premium</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/terms">Terms and conditions</Link>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/refund-policy">Cancellation and refunds</Link>
        </nav>
        <small>
          &copy; {new Date().getFullYear()} {SITE.name}
        </small>
      </div>
    </footer>
  );
}

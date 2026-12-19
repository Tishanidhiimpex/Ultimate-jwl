import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../../components/common/Icon/Icon';
import LuxeButton from '../../components/common/LuxeButton/LuxeButton';
import Reveal from '../../components/motion/Reveal';
import SplitText from '../../components/motion/SplitText';
import { spotlight, trackSpot } from '../../components/motion/Spotlight';
import NotFound from '../NotFound/NotFound';
import { SITE } from '../../constants/site';
import { cn } from '../../utils/helpers';

// ---------------------------------------------------------------------------
// Policies: one entry per page, shown at /policies/<slug>.
// To add a policy (returns, warranty, privacy...), add an entry here and point
// its footer link (data/navigation.js) at /policies/<slug>.
// ---------------------------------------------------------------------------
export const POLICIES = {
  'shipping-pickup': {
    eyebrow: 'Customer Care',
    title: ['Shipping & ', { t: 'Pickup', c: 'italic text-gold-shimmer' }],
    intro: 'Every order is insured, signed for and packed discreetly. Here is how we ship, how pickup works, and what to expect when your piece is on its way.',
    sections: [
      {
        id: 'shipping-methods',
        title: 'Shipping methods',
        icon: 'truck',
        points: [
          'US: FedEx Two Day. Adult signature required.',
          'International $500 and over: FedEx International Priority.',
          'International under $500: FedEx Economy.',
          'We insure every order to the declared value.',
          'We do not ship to P.O. boxes.',
        ],
      },
      {
        id: 'address-signature-security',
        title: 'Address, signature, and security',
        icon: 'shield',
        points: [
          'We ship only to the verified address on your order unless we approve a change in writing before it ships.',
          'Adult signature is required. Carriers may not leave packages unattended.',
          'For security, we do not reroute packages after shipment. If you need to change the address, contact us before it ships.',
        ],
      },
      {
        id: 'hold-at-carrier',
        title: 'Hold at carrier location (pickup)',
        icon: 'pin',
        points: ['We can ship Hold at FedEx Location on request.', 'Bring a government-issued photo ID that matches the order name.', 'Most locations hold packages for 5 business days.'],
      },
      {
        id: 'packaging',
        title: 'Packaging',
        icon: 'bag',
        points: [
          'The outer box is plain with no jewelry words.',
          'Inside, you receive Ultimate Diamond presentation packaging.',
          'Engagement rings include a ring box, a statement of value, and a grading report when applicable.',
          'Loose diamonds ship in a protective stone case.',
          'On request, we can leave prices off the packing slip for gifts.',
        ],
      },
      {
        id: 'tracking-delivery',
        title: 'Tracking and delivery attempts',
        icon: 'mail',
        points: ['We email tracking after shipment.', 'If the carrier cannot get a signature after three attempts, they may hold the package for pickup or return it to us.'],
      },
      {
        id: 'title-risk-inspection',
        title: 'Title, risk of loss, and inspection',
        icon: 'check',
        points: [
          'Title and risk of loss pass to you when the carrier shows a delivery scan or when you pick up the package.',
          `Please open and inspect your order right away. Report any issue within 48 hours to ${SITE.email}.`,
        ],
      },
      {
        id: 'international',
        title: 'International shipments',
        icon: 'refresh',
        points: [
          'The recipient pays duties, VAT, and import taxes.',
          'If a package is refused or unclaimed, we will deduct round-trip shipping, carrier return fees, and any unrecoverable duties or taxes from any refund, subject to this policy and our returns policy.',
        ],
      },
      {
        id: 'pickup-in-store',
        title: 'Pick-up in store',
        icon: 'diamond',
        points: ['You can pick up your order within 90 days of the order date.', 'Bring your invoice or a photo ID that matches the purchaser.'],
        note: 'Items not picked up within 90 days are non-refundable and deposits are forfeited. We may manage unclaimed items after that date.',
      },
    ],
    related: { text: 'Looking for returns or exchanges?', label: 'Read our returns policy', to: '/policies/returns-exchanges' },
  },
  'returns-exchanges': {
    eyebrow: 'Customer Care',
    title: ['Returns & ', { t: 'Exchanges', c: 'italic text-gold-shimmer' }],
    intro: 'Most of our pieces are made for you, so we want you certain before you order. Here is what can come back, what cannot, and exactly how a return or exchange works.',
    sections: [
      {
        id: 'short-version',
        title: 'The short version',
        icon: 'star',
        points: [
          'Made-to-order and custom pieces are made for you, so they are final sale.',
          'Exchanges or store credit may be offered at our discretion. Where we agree to one, the piece must be original and unworn with all packaging and documents. Worn pieces are not eligible.',
        ],
      },
      {
        id: 'in-stock-jewelry',
        title: 'In-stock jewelry',
        icon: 'bag',
        points: ['30-day returns or exchanges in original, unworn condition with all packaging.', 'Refund to the original payment method.', 'Personalized or engraved items are final sale.'],
        note: 'This does not apply to Outlet pieces. Outlet pieces are showroom samples sold as is and are final sale: no returns, exchanges or resizing.',
      },
      {
        id: 'made-to-order',
        title: 'Made-to-order (our standard designs)',
        icon: 'diamond',
        points: [
          'Final sale. Each piece is made for you in your size and metal; once production starts it cannot be returned, exchanged or refunded.',
          'Exchanges or store credit may be offered at our discretion, for pieces in original, unworn condition.',
          'Final sale without exception: eternity bands made to size, special-order center stones, and anything engraved, resized or customized.',
          'See it first: book a visit or a video consultation before you order, and confirm your ring size with us.',
        ],
      },
      {
        id: 'custom-altered',
        title: 'Custom or altered pieces',
        icon: 'compare',
        points: ['Final sale: fully custom designs, bespoke stone orders, and items resized or engraved before shipment.'],
      },
      {
        id: 'certificates-packaging',
        title: 'Certificates and packaging',
        icon: 'shield',
        points: [
          'If we agree to an exchange or an in-stock return, send back all original materials, including grading reports and appraisals if included.',
          'Replacement fees may apply for missing documents.',
        ],
      },
      {
        id: 'how-it-works',
        title: 'How returns and exchanges work',
        icon: 'refresh',
        steps: true,
        points: [
          'Email us first. If the piece is eligible, or we agree to an exchange or store credit, we send an authorization and an insured prepaid label.',
          'Pack securely with all materials. Unauthorized or poorly packed shipments may be refused for security.',
          'We inspect the piece on receipt. Refunds on eligible in-stock pieces process in 5 to 10 business days to the original payment method; store credit is issued once the piece passes inspection.',
        ],
        note: 'Shipping charges, if any, are not refundable unless required by law.',
      },
    ],
    related: { text: 'Wondering how your order ships?', label: 'Read our shipping policy', to: '/policies/shipping-pickup' },
  },
  'warranty-care-sizing': {
    eyebrow: 'Customer Care',
    title: ['Warranty, Care & ', { t: 'Sizing', c: 'italic text-gold-shimmer' }],
    intro: 'Every piece is backed for life against manufacturing defects, and cared for by the same bench that made it. Here is what is covered, how sizing works, and how to make a claim.',
    sections: [
      {
        id: 'what-we-cover',
        title: 'What we cover',
        icon: 'shield',
        points: ['Lifetime warranty against manufacturing defects in metalwork and setting craftsmanship.', 'Complimentary cleaning, stone tightening, and inspection for the life of your piece.'],
      },
      {
        id: 'not-covered',
        title: 'What is not covered',
        icon: 'close',
        points: [
          'Normal wear, loss, theft, accidental damage, chemical exposure, bent settings, prong wear, and any third-party alterations or repairs.',
          'We recommend personal jewelry insurance for loss, theft, or accidents.',
        ],
      },
      {
        id: 'ring-sizing',
        title: 'Ring sizing',
        icon: 'refresh',
        points: ['One complimentary resize within 90 days of delivery when structurally possible.', 'Additional resizes are available at a quoted service rate plus shipping.'],
      },
      {
        id: 'warranty-claim',
        title: 'How to make a warranty claim',
        icon: 'mail',
        steps: true,
        points: [
          'Email photos, your order number, and a short description of the issue.',
          'If the issue is covered, we repair or replace it.',
          'If not covered, we send a clear estimate before any work.',
        ],
      },
      {
        id: 'care',
        title: 'Care recommendation',
        icon: 'diamond',
        text: 'We recommend an annual inspection to keep your piece in top shape and catch maintenance needs early.',
      },
    ],
    related: { text: 'Need to return or exchange a piece?', label: 'Read our returns policy', to: '/policies/returns-exchanges' },
  },
  'diamond-standards': {
    eyebrow: 'Our Promise',
    title: ['Diamond ', { t: 'Standards', c: 'italic text-gold-shimmer' }],
    intro: 'The specifications we stand by, the paperwork that proves them, and our guarantee to beat the price on an identical diamond.',
    sections: [
      {
        id: 'specifications',
        title: 'Specifications we stand by',
        icon: 'diamond',
        points: [
          'Center stone: carat weight, color, clarity, and cut are stated as target minimums. The finished diamond will be within 0.05 ct of the listed carat weight and within one color and one clarity grade of the stated specifications on standard grading scales, while keeping the same overall look as the sample shown.',
          'Carat weight (totals and decimals): single-stone and total carat weights are approximate. Finished pieces fall within the carat-weight ranges shown on the product page. Small variations from hand setting, casting, and ring size are normal and do not affect beauty or durability (example: 0.50 ct is about 0.495 to 0.504 ct).',
          'Fractional totals: meet or exceed the stated fraction and fall within the range shown on the product page.',
          'Melee: accent stones are matched for color, clarity, and make within one grade of the listed range so the piece reads as visually uniform.',
          'Origin disclosure: we clearly state whether diamonds are natural or lab-grown and never cross-substitute.',
        ],
      },
      {
        id: 'spec-unavailable',
        title: 'If a listed spec is unavailable',
        icon: 'compare',
        text: 'If an exact specification is not available, we will propose an equal or better alternative in cut, color, clarity, or carat weight within the tolerances above. For meaningful changes, we will confirm with you before proceeding.',
      },
      {
        id: 'documents',
        title: 'Documents',
        icon: 'shield',
        text: 'When applicable, center stones include grading from a recognized independent laboratory (for example GIA, IGI, or equivalent). Report numbers and any laser inscriptions are recorded on your order.',
      },
      {
        id: 'on-delivery',
        title: 'On delivery',
        icon: 'check',
        text: "Please inspect your piece on receipt. If anything appears inconsistent with the specifications we've outlined, contact us promptly and we will work with you to make it right.",
      },
      {
        id: 'carat-guarantee',
        title: 'Carat weight guarantee',
        icon: 'star',
        points: [
          'Single-stone decimals: weight matches the last decimal or higher within standard tolerances.',
          'Fractional totals: meet or exceed the fraction and fall within the published range.',
          'Small differences from hand setting and ring size are normal and do not affect beauty or durability.',
        ],
      },
      {
        id: 'what-we-beat',
        group: 'Diamond Price Beat Guarantee',
        title: 'What we beat',
        icon: 'diamond',
        points: [
          'An identical diamond from a reputable seller with the same shape, carat, color, clarity, cut grade, polish, symmetry, fluorescence, grading lab, and report number.',
          'Measurements must match within normal lab tolerance and the inscription must match.',
          'The diamond must be in stock and publicly available for immediate purchase on a U.S. site or in an official written quote.',
        ],
      },
      {
        id: 'timing',
        title: 'Timing',
        icon: 'calendar',
        points: ['Requests are accepted before purchase and within 14 days after purchase.'],
      },
      {
        id: 'not-eligible',
        title: 'Not eligible',
        icon: 'close',
        points: [
          'Auctions, marketplaces, private sellers, pre-owned, misprints, "call for price", coupons, bundles, membership pricing, financing incentives, limited-quantity promotions, non-comparable make or certification, and cross-matching natural vs. lab-grown.',
        ],
      },
      {
        id: 'how-to-request',
        title: 'How to request',
        icon: 'mail',
        steps: true,
        points: [
          <>
            Email the link or formal quote. If eligible, we beat the price on the identical diamond, as set out in our{' '}
            <Link to="/price-beat-program" className="text-accent underline-offset-4 hover:underline">
              Price Beat Program
            </Link>
            .
          </>,
          'We may decline requests we cannot verify or that are not comparable.',
        ],
      },
    ],
    related: { text: 'Want the full story on how we beat prices?', label: 'See the Price Beat Program', to: '/price-beat-program' },
  },
  'terms-and-conditions': {
    eyebrow: 'Legal',
    title: ['Terms & ', { t: 'Conditions', c: 'italic text-gold-shimmer' }],
    intro: 'The terms that govern your use of our site and our services, from in-store purchases and custom orders to repairs, memo and text messages.',
    updated: 'Last updated: September 30, 2026',
    sections: [
      {
        id: 'agreement',
        tag: 'Intro',
        title: 'Agreement to these terms',
        icon: 'check',
        text: [
          'These Terms and Conditions govern your use of ultimatediamond.com (the "Site") and any services Ultimate Diamond provides, including in-store purchases, appointments, custom orders, memo and consignment arrangements, and SMS/MMS messaging. By using the Site or any of our services, you agree to these Terms. If you do not agree, please do not use the Site.',
          '"Ultimate Diamond," "we," "us," and "our" refer to Ultimate Diamond, a retail jeweler established in 1959 and operating at 19 W 47th Street in the NYC Diamond District. "You" and "your" refer to the person using the Site or engaging our services.',
        ],
      },
      {
        id: 'sms-terms',
        tag: 'SMS',
        title: 'SMS Terms of Service',
        icon: 'phone',
        terms: [
          [
            'Program description',
            'Ultimate Diamond (including its Ultimate Watch brand) offers an SMS/MMS messaging program. By opting in, you agree to receive text messages from Ultimate Diamond, including appointment confirmations and reminders, order and repair status updates, replies to your inquiries, and, if you opted in to them, occasional promotional offers and event invitations. You can opt in by checking the SMS consent box on a form at ultimatediamond.com, ultimate.watch, or ultimatewatch.co, or by texting START to our number.',
          ],
          ['Message frequency', 'Message frequency varies.'],
          ['Message and data rates', 'Message and data rates may apply.'],
          [
            'Opt out',
            'Text STOP at any time to opt out and stop receiving messages. After you text STOP, you will receive one confirmation message and no further messages. Text START to re-subscribe.',
          ],
          ['Help and support', `Text HELP for help. You can also contact support at ${SITE.phone} or ${SITE.email}, or write to Ultimate Diamond, 19 W 47th Street, New York, NY 10036.`],
          ['Carrier liability', 'Carriers are not liable for delayed or undelivered messages.'],
          [
            'Age restriction',
            'You must be 18 years of age or older to participate in this messaging program. By opting in, you confirm that you are 18+ and the owner or authorized user of the mobile number provided.',
          ],
          ['Consent is not a condition of purchase', 'Agreeing to receive text messages is not required to buy anything or to receive any service from us.'],
          [
            'Privacy',
            <>
              No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information may be shared with service providers that support services such
              as customer care or message delivery. SMS opt-in data and consent will not be shared with third parties for unrelated purposes. See our{' '}
              <Link to="/policies/privacy-policy" className="text-accent underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </>,
          ],
        ],
      },
      {
        id: 'about',
        title: 'About Ultimate Diamond',
        icon: 'diamond',
        text: 'Ultimate Diamond is a family-owned retailer of fine jewelry and timepieces. We specialize in engagement rings, diamonds, loose stones, watches, custom pieces, and jewelry repair. Our team brings more than sixty-five years of experience in the Diamond District and is available in-store during regular business hours.',
      },
      {
        id: 'use-of-site',
        title: 'Use of the Site',
        icon: 'search',
        text: [
          'You agree to use the Site for lawful purposes only. You may not attempt to gain unauthorized access to any portion of the Site, disrupt its operation, or use it in a way that infringes our rights or the rights of any third party.',
          'Content on the Site, including photographs, product descriptions, graphics, and the Ultimate Diamond name and logo, is owned by Ultimate Diamond or its licensors. You may not reproduce, distribute, or create derivative works without our written permission, except for personal, non-commercial browsing.',
        ],
      },
      {
        id: 'product-pricing',
        title: 'Product information and pricing',
        icon: 'star',
        text: [
          'We make every reasonable effort to display our products, stones, and prices accurately. Colors, dimensions, and weights shown on screen are approximations. For certified diamonds and gemstones, the accompanying certificate (GIA, IGI, EGL, or equivalent) governs the official specifications.',
          'Prices are listed in United States dollars and are subject to change without notice. We reserve the right to correct typographical or pricing errors on any order or listing, including after an order is placed. If a correction affects an order you have already placed, we will notify you and offer either adjustment or cancellation with a full refund of any deposit paid.',
          'Taxes are calculated at checkout or at point of sale based on New York State and New York City rates unless you provide a valid out-of-state shipping address.',
        ],
      },
      {
        id: 'purchases-custom',
        title: 'Purchases, deposits, and custom orders',
        icon: 'bag',
        text: 'Most Ultimate Diamond transactions are completed in-store. Online inquiries and appointment bookings begin a conversation, not a binding sale, until the purchase is finalized in writing or at point of sale.',
        terms: [
          [
            'Deposits',
            'Custom orders, special-order stones, and layaway arrangements require a deposit. The deposit amount, balance due, delivery timeline, and any specifications (metal, stones, size, engraving) will be documented on a signed job bag at the time of order. Deposits are non-refundable once work has begun, because custom materials and labor are committed to your specific piece.',
          ],
          [
            'Balance due',
            'The balance on custom and special-order pieces is payable before the item is released. We accept cash, certified check, personal check (subject to clearing), wire transfer, Zelle, and major credit cards. A card-processing fee may apply to credit card payments on custom and high-value orders; the fee, if any, will be disclosed before payment.',
          ],
          [
            'Timeline',
            'Custom order completion dates on the job bag are good-faith estimates. Final timing depends on stone availability, CAD approval rounds, casting and setting schedules, and any revisions you request. We will notify you of material delays; you can cancel for a full refund of any remaining deposit if a delay exceeds thirty days beyond the original estimate and the delay is our fault.',
          ],
          [
            'Changes and cancellations',
            'Changes to a custom order must be made in writing and may require additional time and cost. Once stones are set or material commitments are made, changes may not be possible. Cancellation of a custom order before work begins entitles you to a refund of any portion of the deposit not already spent on materials or outside services.',
          ],
        ],
      },
      {
        id: 'memo-consignment',
        title: 'Memo and consignment',
        icon: 'compare',
        text: [
          'From time to time, we may release a piece to you on memo ("memo out") so you can review it at home, present it, or have it appraised by a third party. A piece on memo remains the property of Ultimate Diamond until paid in full.',
          'Memo terms will be captured on a signed memo form at the time of release. You agree to:',
        ],
        points: [
          'Keep the piece in your personal possession or in secure storage.',
          'Not resize, alter, or mark the piece in any way.',
          'Not present the piece for pawn, collateral, or third-party sale.',
          'Return the piece on or before the return date listed on the memo.',
          'Notify us immediately if the piece is lost, damaged, or stolen.',
        ],
        after: [
          'If the piece is not returned by the due date, you remain financially responsible for the full retail value stated on the memo, plus any collection costs. We may charge the payment method on file or pursue lawful collection.',
          'Separately, we accept pieces on consignment from vendors and estate sellers. Consignment arrangements are governed by a separate consignment agreement.',
        ],
      },
      {
        id: 'appointments',
        title: 'Appointments',
        icon: 'calendar',
        text: [
          'Appointments are confirmed by email and, for customers who provide a mobile number and opt in, by SMS. See Section 9 for SMS terms.',
          "We ask that you give us at least 24 hours' notice to reschedule or cancel, so we can offer the time to another customer. Repeat no-shows (two or more within a six-month window) may result in our declining future appointments without a deposit.",
        ],
      },
      {
        id: 'repairs-service',
        title: 'Repairs, sizing, and service',
        icon: 'refresh',
        text: [
          'Jewelry repair, ring sizing, engraving, and watch service are performed by Ultimate Diamond and, where appropriate, by our trusted third-party jewelers and watchmakers. The estimate provided at drop-off is good-faith and may change if we discover additional issues during service; we will contact you for approval before proceeding with any change that increases the cost.',
          'We photograph pieces at drop-off and retain the photographs for our records. By tendering a piece for service, you authorize us to perform reasonable non-invasive inspection (cleaning, visual, magnified) necessary to estimate and complete the work.',
          'Unclaimed pieces left with us for more than 180 days after completion notification may, to the extent allowed by New York law, be considered abandoned and sold to cover outstanding service charges. We will make at least two reasonable attempts to contact you before taking that step.',
        ],
      },
      {
        id: 'returns-warranty',
        title: 'Returns, refunds, warranty',
        icon: 'shield',
        terms: [
          [
            'Engagement rings and custom pieces',
            'Custom and custom-modified pieces are final sale. Stock engagement rings purchased off the floor may be exchanged or refunded within seven days of purchase if unworn, unsized, and accompanied by all original packaging and certificates.',
          ],
          [
            'Other jewelry and watches',
            'Stock pieces may be exchanged within thirty days of purchase for merchandise of equal or greater value if returned in new condition with the original receipt and packaging. Special-order items and pieces with completed engraving are final sale.',
          ],
          [
            'Warranty',
            "Ultimate Diamond warrants its jewelry workmanship for one year from the date of purchase against manufacturing defects. Warranty does not cover loss of stones due to impact, normal wear of rhodium or plating, or damage caused by misuse. Covered repairs are performed at our workshop at no charge. Watches carry the manufacturer's warranty; we honor and facilitate those claims.",
          ],
        ],
      },
      {
        id: 'sms-program',
        title: 'SMS / MMS messaging program',
        icon: 'mail',
        terms: [
          [
            'Program name',
            "Ultimate Diamond. The Program covers messages from Ultimate Diamond and from its Ultimate Watch brand. Participation is optional and free of charge from us; your carrier's standard message and data rates may apply.",
          ],
          [
            'Program description',
            'If you opt in, we may send you SMS and MMS messages about appointment confirmations and reminders, order and service updates, replies to your inquiries, and, if you opted in to them, occasional offers, new arrivals, and event invitations.',
          ],
          [
            'How to opt in',
            'Check the unchecked SMS consent box on an appointment, quote, or contact form on ultimatediamond.com, ultimate.watch, or ultimatewatch.co; text a keyword such as START to our number; or sign a form in store that includes the SMS consent clause. Consent to receive texts is not a condition of any purchase or service.',
          ],
          ['Message frequency', 'Message frequency varies. Typically a few messages per month, with more around an active appointment, order, or repair.'],
          ['Message and data rates', 'Message and data rates may apply. Check with your mobile carrier for details.'],
          [
            'Opt out',
            'Reply STOP to any message at any time to unsubscribe. You will receive one final confirmation text and no further Program messages. To rejoin, text START to the same number or opt in again on one of our forms.',
          ],
          ['Help', `Reply HELP to any message, call ${SITE.phone}, or email ${SITE.email}.`],
          ['Carriers', 'Carriers are not liable for delayed or undelivered messages. The Program is available on major United States carriers.'],
          [
            'Privacy',
            <>
              No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information may be shared with service providers that support services such
              as customer care or message delivery. SMS opt-in data and consent will not be shared with third parties for unrelated purposes. See our{' '}
              <Link to="/policies/privacy-policy" className="text-accent underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </>,
          ],
          [
            'Compliance',
            'The Program is operated in accordance with applicable United States messaging laws and wireless carrier requirements, including the Telephone Consumer Protection Act and the CTIA Messaging Principles and Best Practices.',
          ],
        ],
      },
      {
        id: 'payment-fraud',
        title: 'Payment and fraud protection',
        icon: 'shield',
        text: [
          'We accept all major payment methods. Orders that trigger our fraud-review process may require identity verification, a signed authorization, or in-store pickup regardless of the shipping address provided. We may decline or cancel any order if verification cannot be completed.',
          `Chargeback disputes are handled through the cardholder's bank. Before initiating a dispute, please contact us at ${SITE.phone} so we can resolve the matter directly.`,
        ],
      },
      {
        id: 'shipping',
        title: 'Shipping',
        icon: 'truck',
        text: [
          'Where shipping is offered, we ship fully insured via FedEx or UPS with signature required. Shipping risk passes to the carrier upon pickup and to you upon delivery signature. If a package arrives damaged or does not match the order, notify us within 48 hours of delivery so we can file a claim with the carrier.',
          'We do not ship to freight forwarders or to P.O. boxes for jewelry orders above $500.',
        ],
      },
      {
        id: 'intellectual-property',
        title: 'Intellectual property',
        icon: 'star',
        text: [
          'All content on the Site, including photographs of our inventory, custom designs, the Ultimate Diamond name, logo, and the look and feel of the Site, is the intellectual property of Ultimate Diamond or its licensors and is protected by United States and international copyright, trademark, and other laws. Nothing in these Terms grants you any license to our intellectual property.',
          'If you believe material on our Site infringes your rights, please contact us with details and a good-faith statement and we will respond promptly.',
        ],
      },
      {
        id: 'third-party',
        title: 'Third-party services',
        icon: 'share',
        text: 'The Site may link to or integrate third-party services (for example, payment processors, mapping services, and SMS carriers). We are not responsible for the content, accuracy, or practices of those services. Your use of them is governed by their own terms and privacy policies.',
      },
      {
        id: 'disclaimers',
        title: 'Disclaimers',
        icon: 'close',
        text: 'To the maximum extent permitted by law, the Site and our services are provided on an "as is" and "as available" basis, without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement. This section does not limit any warranty specifically provided in Section 8 above or any non-waivable consumer rights under New York law.',
      },
      {
        id: 'liability',
        title: 'Limitation of liability',
        icon: 'shield',
        text: [
          'To the maximum extent permitted by law, Ultimate Diamond is not liable for indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site or our services. Our total cumulative liability for any claim arising out of or relating to these Terms or your use of the Site is limited to the amount you paid Ultimate Diamond for the specific transaction at issue in the twelve months preceding the claim.',
          'This section does not apply to liability we cannot lawfully disclaim, including gross negligence, intentional misconduct, or statutory consumer protections.',
        ],
      },
      {
        id: 'governing-law',
        title: 'Governing law and disputes',
        icon: 'pin',
        text: [
          'These Terms are governed by the laws of the State of New York, without regard to conflict-of-laws principles. Any action or proceeding arising out of these Terms shall be brought exclusively in the state or federal courts located in New York County, New York. You consent to the jurisdiction of those courts and waive any objection to venue.',
          `Before filing any legal action, we ask that you contact us at ${SITE.phone} or ${SITE.email} to give us a reasonable opportunity to resolve the matter.`,
        ],
      },
      {
        id: 'changes',
        title: 'Changes to these terms',
        icon: 'refresh',
        text: 'We may update these Terms from time to time. The "Last updated" date at the top reflects the most recent version. Material changes take effect when posted on this page. Your continued use of the Site or our services after the update constitutes acceptance of the revised Terms.',
      },
      {
        id: 'contact',
        title: 'Contact',
        icon: 'mail',
        terms: [
          ['Address', 'Ultimate Diamond, 19 W 47th Street, New York, NY 10036'],
          ['Phone', SITE.phone],
          ['Email', SITE.email],
          ['Web', 'ultimatediamond.com'],
        ],
        note: 'These Terms do not waive any consumer protections you have under New York or federal law, including your rights under the Magnuson-Moss Warranty Act where applicable.',
      },
    ],
    related: { text: 'Questions about an order?', label: 'Read our shipping policy', to: '/policies/shipping-pickup' },
  },
  'privacy-policy': {
    eyebrow: 'Legal',
    title: ['Privacy ', { t: 'Policy', c: 'italic text-gold-shimmer' }],
    intro: 'What personal information we collect, how we use it, who we share it with (and who we do not), and the choices you have.',
    updated: 'Last updated: September 30, 2026',
    sections: [
      {
        id: 'overview',
        tag: 'Intro',
        title: 'Your privacy at Ultimate Diamond',
        icon: 'shield',
        text: [
          'Ultimate Diamond respects your privacy. This Privacy Policy explains what personal information we collect, how we use it, who we share it with (and who we do not share it with), and the choices you have. This policy applies to ultimatediamond.com and to any in-store, phone, email, and SMS interactions with Ultimate Diamond.',
          '"Ultimate Diamond," "we," "us," and "our" refer to Ultimate Diamond, a retail jeweler operating at 19 W 47th Street in New York, NY since 1959. "You" and "your" refer to the person whose information is being processed.',
        ],
      },
      {
        id: 'information-we-collect',
        title: 'Information we collect',
        icon: 'search',
        blocks: [
          {
            lead: 'Information you give us directly',
            text: 'When you book an appointment, place a custom order, pay for a purchase, request a repair, bring a piece in on memo, or contact us with a question, we may collect:',
            points: [
              'Name and preferred name',
              'Mobile and home phone numbers',
              'Email address',
              'Mailing and billing addresses',
              'Date of birth (for age verification and anniversary reminders) and, at your option, anniversary date',
              'Payment information (card details are handled by our payment processor, not stored by us)',
              'Identification for high-value transactions and wire-transfer sales, as required by banking and anti-fraud rules',
              'Preferences you share (styles, sizes, metals, stones, budgets)',
              'Content of messages you send us',
            ],
          },
          {
            lead: 'Information collected automatically',
            text: 'When you use the Site, our servers and service providers may collect:',
            points: [
              'IP address and approximate location derived from it',
              'Browser type, device type, operating system',
              'Pages visited, links clicked, referrer',
              'Timestamps and session information',
              'Cookies and similar technologies (see Section 7)',
            ],
          },
          {
            lead: 'Information from others',
            text: 'We may receive information from your payment card issuer (transaction confirmation), our shipping partners (delivery status), and public sources (for business verification or fraud screening).',
          },
        ],
      },
      {
        id: 'how-we-use',
        title: 'How we use your information',
        icon: 'check',
        text: 'We use your information to:',
        points: [
          'Provide and complete the services and purchases you request.',
          'Send transactional messages by email, phone, or SMS: appointment confirmations, reminders, order status, CAD approval requests, pickup-ready notices, memo return reminders, and balance due reminders.',
          'Process payments, issue receipts, and comply with tax and accounting requirements.',
          'Verify identity and prevent fraud.',
          'Communicate with you about your account, orders, or inquiries.',
          'Operate, maintain, and improve the Site.',
          'With your explicit opt-in, send occasional marketing about new collections, sales, and events; you can opt out at any time.',
          'Comply with law, court orders, and our legitimate business obligations.',
        ],
      },
      {
        id: 'sms-mms',
        title: 'SMS and MMS messaging',
        icon: 'phone',
        text: 'Ultimate Diamond operates one SMS and MMS messaging program (the "Program") for its jewelry business and for its Ultimate Watch brand. This section describes how we handle mobile phone numbers and SMS-related information for both.',
        highlight:
          'No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Information may be shared with service providers that support services such as customer care or message delivery. SMS opt-in data and consent will not be shared with third parties for unrelated purposes.',
        terms: [
          [
            'How we collect your mobile number',
            'We collect it only when you provide it: on an appointment, quote, or contact form on ultimatediamond.com, ultimate.watch, or ultimatewatch.co; in person at 19 W 47th Street; on a signed memo, consignment, or purchase document; or when you text a keyword such as START to our number.',
          ],
          [
            'Consent',
            'We send SMS and MMS messages only to people who have opted in, for example by checking an unchecked consent box on one of our forms, texting us first, or agreeing in writing. Consent is never a condition of any purchase or service. You can decline and still book, buy, sell, or get help by phone or email.',
          ],
          [
            'What we send',
            'Appointment confirmations and reminders, order and service updates, replies to your questions, and, if you opted in, occasional offers, new arrivals, and event invitations. Message frequency varies. Message and data rates may apply.',
          ],
          [
            'Who sees the data',
            'Mobile numbers are used by Ultimate Diamond staff and by the messaging platforms that deliver our texts on our behalf, solely to send the messages you agreed to receive. Those providers process your number under their own privacy and data-processing terms and may not use it for their own purposes.',
          ],
          [
            'How to stop',
            `Reply STOP to any message to opt out. Reply HELP for help, or contact us at ${SITE.phone} or ${SITE.email}. Opting out of texts does not opt you out of email or phone contact; you can manage those separately.`,
          ],
          [
            'Program terms',
            <>
              Full SMS Program terms are in our{' '}
              <Link to="/policies/terms-and-conditions" className="text-accent underline-offset-4 hover:underline">
                Terms and Conditions
              </Link>
              .
            </>,
          ],
        ],
      },
      {
        id: 'how-we-share',
        title: 'How we share information',
        icon: 'share',
        text: 'We share information only as needed to run the business and with your consent. The categories of recipients are:',
        terms: [
          [
            'Service providers',
            'Companies that operate parts of our business under contract: payment processors (Stripe), shipping and logistics (FedEx, UPS), email and SMS delivery (Twilio, our outgoing mail provider), calendar and booking infrastructure, cloud hosting, identity verification, and fraud screening. These providers are contractually required to use your information only to perform the service and to safeguard it.',
          ],
          [
            'Jewelers, watchmakers, and fulfillment partners',
            'For custom orders, repairs, and watch service, we share the minimum necessary information (your name and piece details) with the specific jeweler, watchmaker, or supplier working on your piece. These relationships are governed by confidentiality and professional standards customary in the Diamond District.',
          ],
          [
            'Legal and safety',
            'We may disclose information when required by law, subpoena, court order, or similar governmental process, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others, or to investigate fraud or unauthorized use.',
          ],
          ['Business transfers', 'If Ultimate Diamond is ever sold, merged, or reorganized, customer information may be transferred to the successor, subject to this Privacy Policy.'],
        ],
        note: 'We do not sell your personal information. We do not sell or share your personal information to third parties for their own advertising or marketing purposes. Specifically and as stated in Section 3: mobile phone numbers and SMS consent information are never shared with third parties for marketing.',
      },
      {
        id: 'data-retention',
        title: 'Data retention',
        icon: 'calendar',
        text: 'We keep your information for as long as needed to provide our services and comply with legal, tax, warranty, and accounting obligations. Retention periods vary by type:',
        terms: [
          ['Order, payment, and tax records', 'At least seven years, as required by New York and federal tax rules.'],
          ['Customer contact records', 'Name, phone, email, and address: until you request deletion, subject to the obligations above.'],
          ['Appointment and memo records', 'At least three years after the event, to support warranty and dispute resolution.'],
          ['SMS subscription status', 'Until you opt out, plus a reasonable period to honor your opt-out.'],
          ['Web logs and analytics', 'Typically 13 months, then deleted or anonymized.'],
        ],
      },
      {
        id: 'security',
        title: 'Security',
        icon: 'shield',
        text: [
          'We take reasonable administrative, technical, and physical safeguards to protect your information: encryption in transit, access controls, multi-factor authentication on administrative accounts, secure disposal of records, and staff training. No method of transmission or storage is 100% secure; we cannot guarantee absolute security, but we take the obligation seriously.',
          'We process card payments through a PCI-compliant payment processor and do not store full card numbers on our systems.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and similar technologies',
        icon: 'star',
        text: [
          'The Site uses cookies and similar technologies to keep you signed in during a session, remember your preferences, measure traffic, and improve the experience. You can control cookies through your browser settings. Blocking cookies may affect some parts of the Site.',
          'We do not use cookies to sell or share your browsing behavior with third-party advertisers beyond essential site analytics.',
        ],
      },
      {
        id: 'your-rights',
        title: 'Your rights and choices',
        icon: 'user',
        text: 'You can:',
        terms: [
          ['Access and correct', 'Ask what information we have about you, and request corrections to information that is inaccurate or outdated.'],
          ['Delete', 'Request deletion of information we are not required to retain for legal, tax, or warranty reasons.'],
          ['Opt out of marketing', `Unsubscribe from marketing emails using the link in any marketing message, reply STOP to SMS messages, or call us at ${SITE.phone}.`],
          ['Export', 'Request a copy of the information you provided, in a readable format.'],
          ['Object or restrict', 'Ask us to stop a particular use of your information. We will comply unless we have a legitimate reason we cannot.'],
        ],
        after: [`Send requests to ${SITE.email} or call ${SITE.phone}. We will verify your identity before acting on a request. We aim to respond within 30 days.`],
      },
      {
        id: 'california',
        title: 'California residents (CCPA / CPRA)',
        icon: 'pin',
        text: [
          'If you are a California resident, you have additional rights under the California Consumer Privacy Act and California Privacy Rights Act, including the right to know, delete, correct, and limit use of sensitive personal information, and the right not to be discriminated against for exercising those rights. We do not sell personal information as "sale" is defined under California law, and we do not share personal information for cross-context behavioral advertising.',
          'To exercise your California rights, use the contact details in Section 11.',
        ],
      },
      {
        id: 'children',
        title: 'Children',
        icon: 'heart',
        text: 'The Site and our services are not directed to children under 13, and we do not knowingly collect information from anyone under 13. If you believe we have inadvertently collected information from a child, please contact us and we will delete it.',
      },
      {
        id: 'contact',
        title: 'Contact',
        icon: 'mail',
        terms: [
          ['Address', 'Ultimate Diamond, 19 W 47th Street, New York, NY 10036'],
          ['Phone', SITE.phone],
          ['Email', SITE.email],
          ['Web', 'ultimatediamond.com'],
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        icon: 'refresh',
        text: 'We may update this Privacy Policy from time to time. The "Last updated" date at the top reflects the most recent version. If the change is material, we will notify you through the Site or by another reasonable means. Your continued use of the Site or our services after the update constitutes acceptance of the revised policy.',
        note: 'This Privacy Policy is written to comply with New York state privacy laws, the California Consumer Privacy Act (for California residents), and the Twilio SMS compliance framework for A2P 10DLC messaging. It does not replace legal advice specific to your situation.',
      },
    ],
    related: { text: 'Looking for the rest of our terms?', label: 'Read our Terms and Conditions', to: '/policies/terms-and-conditions' },
  },
};

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------
function Hero({ policy }) {
  const tel = SITE.phone.replace(/\s/g, '');
  return (
    <section onMouseMove={trackSpot} className="relative overflow-hidden pb-14 pt-24 text-center lg:pb-16 lg:pt-28">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1, 520) }} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[340px] w-[720px] -translate-x-1/2 animate-float rounded-full bg-accent/10 blur-[140px] motion-reduce:animate-none" />
      <div className="container relative">
        <Reveal variant="fade" className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-wide4 text-accent">
          <span className="h-px w-10 origin-right animate-line-grow bg-accent" />
          {policy.eyebrow}
          <span className="h-px w-10 origin-left animate-line-grow bg-accent" />
        </Reveal>
        <SplitText as="h1" delay={150} className="mt-5 text-[clamp(42px,5.6vw,84px)] font-light leading-none" parts={policy.title} />
        <Reveal as="p" variant="blur" delay={400} className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-white/70">
          {policy.intro}
        </Reveal>
        {policy.updated && (
          <Reveal as="p" variant="fade" delay={500} className="mt-4 text-[12px] uppercase tracking-[0.2em] text-white/40">
            {policy.updated}
          </Reveal>
        )}
        {/* Contact chips */}
        <Reveal variant="up" delay={600} className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${SITE.email}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-accent hover:text-champagne"
          >
            <Icon name="mail" size={15} className="text-accent" />
            {SITE.email}
          </a>
          <a
            href={`tel:${tel}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-[13px] text-white/85 backdrop-blur transition-colors hover:border-accent hover:text-champagne"
          >
            <Icon name="phone" size={15} className="text-accent" />
            {SITE.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

// Side contents: highlights the section being read and shows how far you are
function Contents({ sections, active, progress }) {
  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
  };

  return (
    <nav aria-label="On this page" className="no-scrollbar sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto pb-6 lg:block">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">On this page</p>
      <div className="relative mt-5 border-l border-white/10">
        {/* Reading progress fills the line */}
        <span className="absolute -left-px top-0 w-px origin-top bg-gradient-to-b from-champagne to-accent transition-[height] duration-300" style={{ height: `${progress * 100}%` }} />
        <ul className="space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              {s.group && <p className="mb-1 mt-5 pl-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">{s.group}</p>}
              <a
                href={`#${s.id}`}
                onClick={(e) => jump(e, s.id)}
                className={cn(
                  'group flex items-baseline gap-3 py-1.5 pl-5 text-[14px] transition-all duration-300',
                  active === s.id ? 'translate-x-1 text-champagne' : 'text-white/50 hover:translate-x-1 hover:text-white'
                )}
              >
                <span className={cn('font-heading text-[13px] transition-colors', active === s.id ? 'text-accent' : 'text-white/30')}>{s.num}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// One paragraph, or a list of them
const paras = (text) => (Array.isArray(text) ? text : [text]);

function Bullets({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((p, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
          {/* Small diamond bullet */}
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
          {p}
        </li>
      ))}
    </ul>
  );
}

function PolicySection({ section }) {
  return (
    <Reveal
      as="section"
      id={section.id}
      variant="up"
      className="group relative scroll-mt-28 overflow-hidden rounded-[22px] border border-white/10 bg-noir-100/70 p-6 transition-colors duration-500 hover:border-accent/40 md:p-8"
    >
      <span className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
      <div className="relative flex items-start gap-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/40 bg-black text-accent transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-accent group-hover:shadow-[0_0_24px_-6px_rgba(184,151,90,0.8)]">
          <Icon name={section.icon} size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <span className="font-heading text-[13px] uppercase tracking-wider text-accent">{section.num}</span>
          <h2 className="mt-0.5 font-heading text-[clamp(24px,2.4vw,30px)] font-light leading-tight text-white">{section.title}</h2>
          <span className="mt-3 block h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
          {section.text && (
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/75">
              {paras(section.text).map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          )}
          {section.highlight && <p className="mt-5 border-l-2 border-accent pl-4 text-[15px] font-medium leading-relaxed text-white">{section.highlight}</p>}
          {section.blocks?.map((b) => (
            // Sub-parts led by a gold term, each with its own optional list
            <div key={b.lead} className="mt-6 first:mt-5">
              <p className="text-[15px] leading-relaxed text-white/75">
                <span className="font-medium text-champagne">{b.lead}.</span> {b.text}
              </p>
              {b.points && <Bullets items={b.points} />}
            </div>
          ))}
          {section.terms && (
            // Paragraphs led by a bold term, e.g. "Opt out. Text STOP..."
            <dl className="mt-5 divide-y divide-white/[0.06]">
              {section.terms.map(([k, v]) => (
                <div key={k} className="py-3 text-[15px] leading-relaxed first:pt-0 last:pb-0 sm:grid sm:grid-cols-[190px_1fr] sm:gap-6">
                  <dt className="font-medium text-champagne">{k}</dt>
                  <dd className="mt-1 text-white/75 sm:mt-0">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {!section.points ? null : section.steps ? (
            // Numbered steps joined by a gold line
            <ol className="relative mt-6 space-y-5">
              <span className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-accent/70 via-accent/30 to-transparent" />
              {section.points.map((p, i) => (
                <li key={i} className="relative flex gap-4 text-[15px] leading-relaxed text-white/75">
                  <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent/60 bg-noir font-heading text-[15px] text-champagne transition-colors duration-500 group-hover:bg-accent group-hover:text-noir">
                    {i + 1}
                  </span>
                  <span className="pt-1">{p}</span>
                </li>
              ))}
            </ol>
          ) : (
            <Bullets items={section.points} />
          )}
          {section.after && (
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/75">
              {section.after.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          )}
          {section.note && (
            <p className="mt-6 flex gap-3 rounded-xl border border-accent/30 bg-accent/[0.06] px-4 py-3.5 text-[14px] leading-relaxed text-champagne/90">
              <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-accent" />
              {section.note}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
}

// Divider that opens a second part of a policy (e.g. the Price Beat Guarantee)
function GroupHeading({ title }) {
  return (
    <Reveal variant="fade" className="flex items-center gap-5 pb-2 pt-12">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/50" />
      <h2 className="flex items-center gap-3 font-heading text-[clamp(26px,2.8vw,36px)] font-light text-white">
        <span className="h-2 w-2 rotate-45 bg-accent" />
        {title}
        <span className="h-2 w-2 rotate-45 bg-accent" />
      </h2>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/50" />
    </Reveal>
  );
}

function StillQuestions() {
  return (
    <section onMouseMove={trackSpot} className="relative mt-24 overflow-hidden border-t border-white/10 py-20 text-center lg:py-28">
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spotlight(0.1, 520) }} />
      <div className="container relative">
        <SplitText as="h2" className="text-[clamp(32px,4vw,54px)] font-light leading-[1.05]" parts={['Still have ', { t: 'questions?', c: 'italic text-gold-shimmer' }]} />
        <Reveal as="p" variant="blur" delay={200} className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-white/65">
          Our concierge answers every message personally, usually the same business day.
        </Reveal>
        <Reveal variant="up" delay={400} className="mt-9 flex flex-wrap justify-center gap-3">
          <LuxeButton to="/contact">Contact Us</LuxeButton>
          <LuxeButton to="/book-an-appointment" variant="ghost">
            Book an Appointment
          </LuxeButton>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function Policy({ slug: fixedSlug }) {
  const params = useParams();
  const slug = fixedSlug || params.slug;
  const policy = POLICIES[slug];
  const body = useRef(null);
  const [active, setActive] = useState(policy?.sections[0].id);
  const [progress, setProgress] = useState(0);

  // Which section is being read, and how far down the policy the reader is
  useEffect(() => {
    if (!policy) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = policy.sections[0].id;
      for (const s of policy.sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      setActive(current);
      const r = body.current?.getBoundingClientRect();
      if (r) setProgress(Math.min(1, Math.max(0, (line - r.top) / r.height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [policy]);

  if (!policy) return <NotFound />;

  // Numbered 01, 02...; a section with a tag (e.g. "Intro") shows the tag and is not counted,
  // so the numbers match references like "See Section 9"
  let count = 0;
  const sections = policy.sections.map((s) => ({ ...s, num: s.tag || String(++count).padStart(2, '0') }));

  return (
    // key: moving from one policy to another replays the entrance animations.
    // data-no-reveal: this page runs its own animations, so the site-wide auto reveal skips it
    <div key={slug} data-no-reveal className="theme-dark grain overflow-x-clip bg-noir text-white">
      <Hero policy={policy} />

      <div className="container">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[260px_1fr] lg:gap-14">
          <aside>
            <Contents sections={sections} active={active} progress={progress} />
          </aside>
          <div ref={body} className="space-y-5">
            {sections.map((s) => (
              <Fragment key={s.id}>
                {s.group && <GroupHeading title={s.group} />}
                <PolicySection section={s} />
              </Fragment>
            ))}
            {policy.related && (
              <Reveal variant="fade" className="pt-4 text-center text-[13px] text-white/45">
                {policy.related.text}{' '}
                <Link to={policy.related.to} className="text-accent underline-offset-4 hover:underline">
                  {policy.related.label}
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      <StillQuestions />
    </div>
  );
}

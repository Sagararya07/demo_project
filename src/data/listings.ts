import type { Listing, PricingModel } from '../types';
import { headingOfType } from './taxonomy';
import { CITIES } from './cities';

// All companies and people below are invented. Emails use example.com and
// phone numbers are obviously fake (555-01xx in the US, 00000 in India).

export const DEMO_PROVIDER_ID = 'demo-provider';
export const DEMO_SEARCHER_ID = 'demo-searcher';
const SEED_OWNER = 'seed-owner';

// Reference moment the seed dates are written against. makeSeedState() shifts
// them so the newest seed item is always about a day or two before "now".
const BASE = Date.UTC(2026, 10, 25, 9, 0, 0);
export const SEED_REFERENCE_TIME = Date.UTC(2026, 10, 26, 12, 0, 0);

interface Raw {
  id: string;
  owner?: string;
  company: string;
  type: string;
  short: string;
  full: string;
  services: string[];
  locations: string[];
  remote?: boolean;
  pricing: PricingModel;
  contact: string;
  daysAgo: number;
  paused?: boolean;
}

function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

let phoneCounter = 10;

function build(r: Raw): Listing {
  const heading = headingOfType(r.type);
  if (!heading) throw new Error(`Unknown type ${r.type}`);
  const first = r.locations[0];
  const country = CITIES.find((c) => c.id === first)?.country ?? 'United States';
  phoneCounter += 1;
  const num = String(phoneCounter).padStart(2, '0');
  const phone = country === 'India' ? `+91 00000 000${num}` : `+1 555 01${num}`;
  const [fn, ...rest] = r.contact.toLowerCase().split(' ');
  return {
    id: r.id,
    ownerId: r.owner ?? SEED_OWNER,
    companyName: r.company,
    heading: heading.id,
    type: r.type,
    shortDescription: r.short,
    fullDescription: r.full,
    services: r.services,
    locations: r.locations,
    remote: r.remote ?? false,
    pricing: r.pricing,
    contactPerson: r.contact,
    email: `${fn}.${rest.join('')}@example.com`,
    phone,
    website: `https://www.${slug(r.company)}.example.com`,
    status: r.paused ? 'paused' : 'active',
    createdAt: new Date(BASE - r.daysAgo * 86400000).toISOString(),
  };
}

const RAW: Raw[] = [
  // ---------- Demo provider: Brooks Growth Partners ----------
  {
    id: 'l-brooks-insurance', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Insurance Leads', type: 'insurance',
    short: 'Ready-to-call insurance leads for agencies in Austin and Denver. You pay only for leads that match your policy types.',
    full: 'We run local campaigns that bring in people who are comparing home, auto and small-business cover. Each lead is checked by phone before it reaches you, so your agents spend time on real prospects. We share the weekly numbers with you in plain language.',
    services: ['Home and auto insurance leads', 'Small-business cover leads', 'Phone-checked prospects', 'Weekly lead report'],
    locations: ['austin', 'denver'], pricing: 'Pay per lead', contact: 'Daniel Brooks', daysAgo: 30,
  },
  {
    id: 'l-brooks-events', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Event Planning', type: 'event-organizers',
    short: 'We plan and run business meet-ups and small conferences in Mumbai and Pune, from venue booking to on-the-day check-in.',
    full: 'Our team handles venue, catering, speakers and guest lists for events of 50 to 400 people. You get one point of contact and a clear budget before anything is booked. We also help follow up with guests after the event.',
    services: ['Venue and catering', 'Speaker booking', 'Guest list and check-in', 'After-event follow-up'],
    locations: ['mumbai', 'pune'], pricing: 'One-time fee', contact: 'Daniel Brooks', daysAgo: 28,
  },
  {
    id: 'l-brooks-resale', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Resale Launch', type: 'secondhand-selling',
    short: 'Help for new secondhand sellers in Seattle: sourcing, pricing, photos and listing, so you can start selling in two weeks.',
    full: 'We guide small teams that want to sell used furniture, electronics and clothing. You get a sourcing plan, a pricing sheet and photo tips. We take a share of each sale, so we only earn when you do.',
    services: ['Sourcing plan', 'Pricing sheet', 'Photo and listing coaching', 'Sales channel setup'],
    locations: ['seattle'], pricing: 'Commission on results', contact: 'Daniel Brooks', daysAgo: 26,
  },
  {
    id: 'l-brooks-realestate', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Property Leads', type: 'real-estate',
    short: 'Buyer and seller enquiries for agents in Chicago and Boston, delivered by email each morning with the contact details.',
    full: 'We find people who are thinking of buying or selling a home and ask them a few short questions first. You receive the answers together with the lead, so your first call is already informed. Monthly plans can be paused at any time.',
    services: ['Buyer enquiries', 'Seller enquiries', 'Pre-qualifying questions', 'Daily email delivery'],
    locations: ['chicago', 'boston'], pricing: 'Monthly plan', contact: 'Daniel Brooks', daysAgo: 24,
  },
  {
    id: 'l-brooks-b2b', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - B2B Meetings', type: 'b2b',
    short: 'We book first meetings between your sales team and the right decision makers at growing companies. Fully remote.',
    full: 'We research the companies you want to reach, write the outreach and book calls straight into your calendar. You tell us which roles and company sizes you want, and we report every week on replies and meetings booked.',
    services: ['Account research', 'Outreach writing', 'Calendar booking', 'Weekly reply report'],
    locations: ['san-francisco', 'seattle', 'bengaluru'], remote: true, pricing: 'On request', contact: 'Daniel Brooks', daysAgo: 22,
  },
  {
    id: 'l-brooks-community', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Community Builders', type: 'communities',
    short: 'We set up and look after online and in-person communities for small brands in Bengaluru and Hyderabad.',
    full: 'A good community needs a clear purpose and someone who shows up every day. We pick the platform, write the welcome guide, host the first events and train your own team to take over.',
    services: ['Community set-up', 'Welcome guide', 'Host and moderator support', 'Team training'],
    locations: ['bengaluru', 'hyderabad'], remote: true, pricing: 'Monthly plan', contact: 'Daniel Brooks', daysAgo: 20,
  },
  {
    id: 'l-brooks-toolkit', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Reseller Toolkit', type: 'software-and-services',
    short: 'A starter kit of templates and simple tools for people who resell products online: price lists, order sheets and customer messages.',
    full: 'We give you ready-made spreadsheets, message templates and a short video course on running a resale business. It works for one person or a small team, and there is nothing to install.',
    services: ['Price list templates', 'Order tracking sheets', 'Customer message templates', 'Short video course'],
    locations: ['austin', 'denver', 'chicago'], remote: true, pricing: 'One-time fee', contact: 'Daniel Brooks', daysAgo: 18,
  },
  {
    id: 'l-brooks-education', owner: DEMO_PROVIDER_ID, company: 'Brooks Growth Partners - Student Enrolment Leads', type: 'education',
    short: 'Student and parent enquiries for training centres and coaching schools in Delhi and Mumbai. Currently paused.',
    full: 'We run local campaigns that bring in parents and students looking for courses. Each enquiry includes the course they asked about and the best time to call. This listing is paused while we update our offer.',
    services: ['Course enquiries', 'Best-time-to-call notes', 'Monthly summary'],
    locations: ['delhi', 'mumbai'], pricing: 'Pay per lead', contact: 'Daniel Brooks', daysAgo: 16, paused: true,
  },

  // ---------- Lead generation: Real estate ----------
  {
    id: 'l-re-1', company: 'Harbor Lane Property Leads', type: 'real-estate',
    short: 'Home buyer and seller enquiries for agents in Austin and Denver. You pay for each lead that answers its qualifying questions.',
    full: 'We advertise locally and collect short forms from people planning a move. Leads are sent to you within minutes, with budget and timing already filled in.',
    services: ['Buyer leads', 'Seller leads', 'Instant lead alerts'],
    locations: ['austin', 'denver'], pricing: 'Pay per lead', contact: 'Maya Lindqvist', daysAgo: 40,
  },
  {
    id: 'l-re-2', company: 'Brickwell Buyer Network', type: 'real-estate',
    short: 'Connects flat buyers in Mumbai and Pune with builders and brokers. We earn a share only when a sale closes.',
    full: 'We talk to each buyer, understand budget and area, and introduce them to two or three matching sellers. You only pay a commission once the sale is complete.',
    services: ['Buyer matching', 'Site visit booking', 'Builder introductions'],
    locations: ['mumbai', 'pune'], pricing: 'Commission on results', contact: 'Arjun Nair', daysAgo: 35,
  },
  {
    id: 'l-re-3', company: 'Keystone Home Seekers', type: 'real-estate',
    short: 'A steady monthly flow of renters and buyers for property managers and agents in Boston and Chicago, plus remote lead support.',
    full: 'Pick a monthly volume and we keep your pipeline full. We also write your listing pages and set up simple follow-up emails.',
    services: ['Renter leads', 'Buyer leads', 'Listing page writing', 'Follow-up emails'],
    locations: ['boston', 'chicago'], remote: true, pricing: 'Monthly plan', contact: 'Priya Raman', daysAgo: 33,
  },
  {
    id: 'l-re-4', company: 'Lotus Plot and Flat Leads', type: 'real-estate',
    short: 'Plot and apartment enquiries for developers across Bengaluru, Hyderabad and Chennai, with phone checks on every lead.',
    full: 'Our callers confirm interest and budget before sending a lead. You get a short note on each person, so site visits are well planned.',
    services: ['Plot leads', 'Apartment leads', 'Phone checks'],
    locations: ['bengaluru', 'hyderabad', 'chennai'], pricing: 'Pay per lead', contact: 'Kavya Menon', daysAgo: 31,
  },
  // ---------- Lead generation: Insurance ----------
  {
    id: 'l-ins-1', company: 'Safe Harbor Quote Desk', type: 'insurance',
    short: 'People asking for home and renters insurance quotes in Seattle and Denver, passed to your agents the same day.',
    full: 'We run a simple quote form on local comparison pages. Each request is sent to one agency only, so you are never competing with five others for the same person.',
    services: ['Home quote requests', 'Renters quote requests', 'Single-agency delivery'],
    locations: ['seattle', 'denver'], pricing: 'Pay per lead', contact: 'Elena Park', daysAgo: 38,
  },
  {
    id: 'l-ins-2', company: 'Policy Path Referrals', type: 'insurance',
    short: 'Health and term-life insurance referrals for advisers in Delhi and Mumbai. Pay a commission only on policies sold.',
    full: 'We help families understand their options and then refer them to one adviser. You are paid nothing up front and share a fixed percentage once the policy starts.',
    services: ['Health insurance referrals', 'Term-life referrals', 'Family needs check'],
    locations: ['delhi', 'mumbai'], pricing: 'Commission on results', contact: 'Rohan Iyer', daysAgo: 36,
  },
  {
    id: 'l-ins-3', company: 'Shield and Stone Lead Studio', type: 'insurance',
    short: 'Monthly lead packages for independent insurance agents in Chicago and Boston, plus remote campaign setup and reporting.',
    full: 'We build and run your ads, landing pages and follow-up emails. You receive a clear monthly report that shows cost per lead and how many became customers.',
    services: ['Ad campaigns', 'Landing pages', 'Follow-up emails', 'Monthly report'],
    locations: ['chicago', 'boston'], remote: true, pricing: 'Monthly plan', contact: 'Grace Whitfield', daysAgo: 29,
  },
  {
    id: 'l-ins-4', company: 'Coverwise Prospect Co', type: 'insurance',
    short: 'Motor and small-shop insurance prospects for agencies in Chennai and Bengaluru. Pricing depends on volume.',
    full: 'We reach vehicle owners and small shop keepers whose cover is about to end. Tell us your target numbers and we will send a price.',
    services: ['Motor insurance prospects', 'Shop insurance prospects', 'Renewal reminders'],
    locations: ['chennai', 'bengaluru'], pricing: 'On request', contact: 'Meera Krishnan', daysAgo: 27,
  },
  // ---------- Lead generation: Healthcare ----------
  {
    id: 'l-hc-1', company: 'Clinic Bridge Patient Leads', type: 'healthcare',
    short: 'New-patient enquiries for private clinics and therapy practices in Austin and San Francisco, on a simple monthly plan.',
    full: 'We help people find the right clinic and book a first visit. Your front desk gets a short list of enquiries each morning, with the service each person asked about.',
    services: ['New-patient enquiries', 'Appointment requests', 'Morning enquiry list'],
    locations: ['austin', 'san-francisco'], pricing: 'Monthly plan', contact: 'Noah Fischer', daysAgo: 45,
  },
  {
    id: 'l-hc-2', company: 'WellPath Enquiry Partners', type: 'healthcare',
    short: 'Health check-up and diagnostic centre enquiries for providers in Pune and Mumbai. Pay for each booked enquiry.',
    full: 'We run local awareness campaigns for health packages and tests. You pay for each person who asks to book, and we remove duplicates before billing.',
    services: ['Health package enquiries', 'Diagnostic test bookings', 'Duplicate removal'],
    locations: ['pune', 'mumbai'], pricing: 'Pay per lead', contact: 'Ananya Deshpande', daysAgo: 42,
  },
  {
    id: 'l-hc-3', company: 'Careline Launch Campaigns', type: 'healthcare',
    short: 'A one-time campaign to launch a new clinic or service in Boston or Seattle, with a clear plan for the first 60 days.',
    full: 'We prepare your messaging, build a simple web page and run a short paid campaign. At the end you get a report on enquiries and what to repeat.',
    services: ['Launch plan', 'Web page', 'Short paid campaign', 'Final report'],
    locations: ['boston', 'seattle'], pricing: 'One-time fee', contact: 'Hannah Cole', daysAgo: 37,
  },
  {
    id: 'l-hc-4', company: 'Dental and Derm Demand', type: 'healthcare',
    short: 'Dental and skin-care clinics in Hyderabad and Delhi get steady enquiries from people searching nearby. Price on request.',
    full: 'We focus on clinics that offer clear, planned treatments. We tailor the campaign to your services and share a price after a short call.',
    services: ['Dental enquiries', 'Skin-care enquiries', 'Local search campaigns'],
    locations: ['hyderabad', 'delhi'], pricing: 'On request', contact: 'Imran Qureshi', daysAgo: 32,
  },
  // ---------- Lead generation: Education ----------
  {
    id: 'l-ed-1', company: 'Campus Compass Leads', type: 'education',
    short: 'Student enquiries for colleges and short-course providers in Boston and Chicago, paid per verified enquiry.',
    full: 'We reach adults looking to retrain or study part-time. Every enquiry is confirmed by email before we send it, so your admissions team sees real interest.',
    services: ['Adult learner enquiries', 'Short-course enquiries', 'Email confirmation'],
    locations: ['boston', 'chicago'], pricing: 'Pay per lead', contact: 'Olivia Hart', daysAgo: 44,
  },
  {
    id: 'l-ed-2', company: 'LearnLoop Enrolment Co', type: 'education',
    short: 'Online and in-person course enrolments for training providers in Bengaluru and Chennai. We earn a share of each enrolment.',
    full: 'We promote your courses to students and working professionals. You pay a fixed percentage of the fee for each person who enrols.',
    services: ['Course promotion', 'Enrolment tracking', 'Parent and student calls'],
    locations: ['bengaluru', 'chennai'], remote: true, pricing: 'Commission on results', contact: 'Sanjay Pillai', daysAgo: 41,
  },
  {
    id: 'l-ed-3', company: 'Tutor Match Studio', type: 'education',
    short: 'We bring parents to home tutors and small tuition centres in Denver and Austin with a flat monthly plan.',
    full: 'Parents tell us the subject and grade, and we send the request to tutors who have space. Tutors and centres pay one monthly fee and keep all contact details.',
    services: ['Parent requests', 'Subject and grade matching', 'Tutor profile page'],
    locations: ['denver', 'austin'], pricing: 'Monthly plan', contact: 'Lucas Bennett', daysAgo: 39,
  },
  {
    id: 'l-ed-4', company: 'Skillgate Admissions Reach', type: 'education',
    short: 'A one-time admissions drive for institutes in Delhi, Pune and Hyderabad, including ads, forms and follow-up scripts.',
    full: 'We plan a six-week campaign around your intake dates. You receive ready scripts for the admissions team and a report on every enquiry.',
    services: ['Admissions campaign', 'Enquiry forms', 'Follow-up scripts'],
    locations: ['delhi', 'pune', 'hyderabad'], pricing: 'One-time fee', contact: 'Divya Chandran', daysAgo: 34,
  },
  // ---------- Lead generation: B2B ----------
  {
    id: 'l-b2b-1', company: 'Northwind Meeting Makers', type: 'b2b',
    short: 'Booked first meetings for software and service firms in San Francisco and Seattle. Pay for each meeting held.',
    full: 'We contact the people you want to reach and only bill when the meeting actually takes place. Your team gets a short brief about each person beforehand.',
    services: ['Meeting booking', 'Prospect briefs', 'Reply handling'],
    locations: ['san-francisco', 'seattle'], remote: true, pricing: 'Pay per lead', contact: 'Ethan Rowe', daysAgo: 43,
  },
  {
    id: 'l-b2b-2', company: 'Ledger Lane Outreach', type: 'b2b',
    short: 'Outreach to finance heads at mid-sized firms in Mumbai and Bengaluru, run on a fixed monthly plan.',
    full: 'We send personal emails and follow up by phone for accounting, payroll and billing tools. You get a monthly list of interested companies.',
    services: ['Email outreach', 'Phone follow-up', 'Interested company list'],
    locations: ['mumbai', 'bengaluru'], pricing: 'Monthly plan', contact: 'Tanvi Shah', daysAgo: 38,
  },
  {
    id: 'l-b2b-3', company: 'Pipeline Porch', type: 'b2b',
    short: 'We find buyers for equipment and supplies firms in Chicago and Denver and take a commission on deals won.',
    full: 'Our team contacts purchasing managers, asks about upcoming needs and introduces your sales team. We are paid once the first order is placed.',
    services: ['Purchasing manager outreach', 'Needs mapping', 'Warm introductions'],
    locations: ['chicago', 'denver'], pricing: 'Commission on results', contact: 'Victor Almeida', daysAgo: 36,
  },
  {
    id: 'l-b2b-4', company: 'Ironbark Account Openers', type: 'b2b',
    short: 'Remote account-opening campaigns for service companies that want new business clients in Austin and Boston.',
    full: 'We design a campaign around one clear offer and test it with a small group first. Pricing depends on the size of your target list.',
    services: ['Campaign design', 'Small-group test', 'Full roll-out'],
    locations: ['austin', 'boston'], remote: true, pricing: 'On request', contact: 'Chloe Sutton', daysAgo: 30,
  },
  // ---------- Lead generation: Home improvement ----------
  {
    id: 'l-hi-1', company: 'Roofline Request Co', type: 'home-improvement',
    short: 'Roof repair and replacement requests for roofers in Denver and Austin. Pay only for leads in your postcodes.',
    full: 'Homeowners tell us what happened and send a rough size. We send the request to you with their photos, so you can give a quick price.',
    services: ['Roof repair requests', 'Roof replacement requests', 'Photo attachments'],
    locations: ['denver', 'austin'], pricing: 'Pay per lead', contact: 'Jack Morrison', daysAgo: 46,
  },
  {
    id: 'l-hi-2', company: 'Kitchen and Bath Callbacks', type: 'home-improvement',
    short: 'Remodelling enquiries for kitchen and bathroom contractors in Seattle and San Francisco on a monthly plan.',
    full: 'We run local ads and a simple design quiz that shows what the homeowner wants. You see their answers before you call.',
    services: ['Kitchen remodel enquiries', 'Bathroom remodel enquiries', 'Design quiz answers'],
    locations: ['seattle', 'san-francisco'], pricing: 'Monthly plan', contact: 'Sophie Laurent', daysAgo: 40,
  },
  {
    id: 'l-hi-3', company: 'Gharsetu Renovation Leads', type: 'home-improvement',
    short: 'Painting, flooring and interior work enquiries for contractors in Mumbai, Pune and Chennai. Pay per lead.',
    full: 'We connect homeowners to up to two contractors per job. You can set the job size and areas you serve, and we only send those.',
    services: ['Painting enquiries', 'Flooring enquiries', 'Interior work enquiries'],
    locations: ['mumbai', 'pune', 'chennai'], pricing: 'Pay per lead', contact: 'Rahul Verma', daysAgo: 34,
  },
  {
    id: 'l-hi-4', company: 'Fixwell Local Jobs', type: 'home-improvement',
    short: 'Plumbing, electrical and repair job requests for service professionals in Bengaluru, Hyderabad and Delhi.',
    full: 'People book a visit through our page. You pay a fixed share of the job value once the work is done and the customer confirms.',
    services: ['Plumbing jobs', 'Electrical jobs', 'General repair jobs'],
    locations: ['bengaluru', 'hyderabad', 'delhi'], pricing: 'Commission on results', contact: 'Nisha Rao', daysAgo: 28,
  },

  // ---------- Networking: Membership groups ----------
  {
    id: 'l-mg-1', company: 'Founders Table Circle', type: 'membership-groups',
    short: 'A paid monthly circle for early-stage founders in Austin and San Francisco, with dinners and a private member list.',
    full: 'Members meet twice a month in small groups of eight. We pair people with similar goals and keep the group private and friendly.',
    services: ['Monthly dinners', 'Private member list', 'Peer pairing'],
    locations: ['austin', 'san-francisco'], pricing: 'Monthly plan', contact: 'Isabel Moreno', daysAgo: 50,
  },
  {
    id: 'l-mg-2', company: 'Trade Guild Connect', type: 'membership-groups',
    short: 'A membership group for small trade businesses in Chicago and Boston, with supplier discounts and quarterly meet-ups.',
    full: 'Members get access to shared supplier prices and a yearly directory. We host four meet-ups a year and a simple online board for questions.',
    services: ['Supplier discounts', 'Quarterly meet-ups', 'Member directory'],
    locations: ['chicago', 'boston'], pricing: 'Monthly plan', contact: 'Peter Lang', daysAgo: 47,
  },
  {
    id: 'l-mg-3', company: 'Mumbai Makers Union', type: 'membership-groups',
    short: 'A members club for small manufacturers and craft makers in Mumbai and Pune. Pay a single joining fee.',
    full: 'Members receive a listing in our directory, monthly open days and help with trade fair stalls. There is no yearly renewal.',
    services: ['Directory listing', 'Open days', 'Trade fair help'],
    locations: ['mumbai', 'pune'], pricing: 'One-time fee', contact: 'Sneha Kulkarni', daysAgo: 44,
  },
  {
    id: 'l-mg-4', company: 'Peer Roundtable Club', type: 'membership-groups',
    short: 'Remote peer groups for business owners in Bengaluru and Delhi. Each group has eight people and meets every two weeks.',
    full: 'We match owners by company size and challenge. A trained host keeps the meetings useful. Pricing depends on group type, so please ask.',
    services: ['Peer groups', 'Trained host', 'Matching by company size'],
    locations: ['bengaluru', 'delhi'], remote: true, pricing: 'On request', contact: 'Aditya Bose', daysAgo: 41,
  },
  // ---------- Networking: Communities ----------
  {
    id: 'l-co-1', company: 'Operators Open Forum', type: 'communities',
    short: 'An online forum for operations managers, with weekly questions and monthly video calls. Meet-ups in Seattle.',
    full: 'Members share how they run daily work: hiring, tools, suppliers. We host a monthly call with a guest and keep the forum friendly and free of ads.',
    services: ['Online forum', 'Monthly guest calls', 'Seattle meet-ups'],
    locations: ['seattle'], remote: true, pricing: 'Monthly plan', contact: 'Rachel Kim', daysAgo: 52,
  },
  {
    id: 'l-co-2', company: 'Retail Owners Huddle', type: 'communities',
    short: 'A local community for shop owners in Denver and Chicago. Join once for a joining fee and attend every huddle.',
    full: 'Shop owners meet every month to swap ideas on stock, staff and seasons. New members get a welcome pack and a buddy.',
    services: ['Monthly huddles', 'Welcome pack', 'Member buddy'],
    locations: ['denver', 'chicago'], pricing: 'One-time fee', contact: 'Tom Hadley', daysAgo: 48,
  },
  {
    id: 'l-co-3', company: 'Southern Startups Collective', type: 'communities',
    short: 'A community for startup teams in Chennai, Hyderabad and Bengaluru with weekly chats and a monthly demo evening.',
    full: 'Founders and early staff share what they are building and ask for help. Each demo evening has five short talks and plenty of time to meet people.',
    services: ['Weekly chats', 'Monthly demo evening', 'Hiring board'],
    locations: ['chennai', 'hyderabad', 'bengaluru'], pricing: 'Monthly plan', contact: 'Lakshmi Venkat', daysAgo: 43,
  },
  {
    id: 'l-co-4', company: 'Local Shop Alliance', type: 'communities',
    short: 'A neighbourhood alliance for independent shops in Austin and Boston, with shared offers and joint events.',
    full: 'We help shops promote each other and run joint sales days. Pricing depends on how many shops are in your street, so ask us for a quote.',
    services: ['Shared offers', 'Joint sales days', 'Street map listing'],
    locations: ['austin', 'boston'], pricing: 'On request', contact: 'Maria Santos', daysAgo: 39,
  },
  // ---------- Networking: Event organizers ----------
  {
    id: 'l-eo-1', company: 'Summit Craft Events', type: 'event-organizers',
    short: 'Conference and product launch organisers in San Francisco and Seattle. One fixed fee covers planning and the event day.',
    full: 'We manage venue, schedule, speakers and AV for events of up to 500 people. You get a plain budget and a checklist two months ahead.',
    services: ['Conference planning', 'Product launches', 'Speaker and AV management'],
    locations: ['san-francisco', 'seattle'], pricing: 'One-time fee', contact: 'Ben Alvarez', daysAgo: 49,
  },
  {
    id: 'l-eo-2', company: 'Gatherly Trade Shows', type: 'event-organizers',
    short: 'Trade show stands and visitor programmes in Chicago and Denver. Ask for a quote based on your stand size.',
    full: 'We design and build stands, and bring in targeted visitors. We also train your staff to talk to visitors in a helpful way.',
    services: ['Stand design', 'Visitor programme', 'Staff training'],
    locations: ['chicago', 'denver'], pricing: 'On request', contact: 'Dana Whitaker', daysAgo: 46,
  },
  {
    id: 'l-eo-3', company: 'Marigold Conferences', type: 'event-organizers',
    short: 'Business conferences and award evenings in Delhi, Bengaluru and Hyderabad, planned for a single clear fee.',
    full: 'Our team looks after venue, guests, media and stage. We share a detailed plan with costs before you commit.',
    services: ['Business conferences', 'Award evenings', 'Guest and media handling'],
    locations: ['delhi', 'bengaluru', 'hyderabad'], pricing: 'One-time fee', contact: 'Pooja Bhatia', daysAgo: 42,
  },
  {
    id: 'l-eo-4', company: 'Pop-Up Mixers Collective', type: 'event-organizers',
    short: 'Small after-work mixers for brands in Austin and Boston. We earn a share of ticket sales and sponsor fees.',
    full: 'We find the venue, invite the guests and handle sign-up. You only pay when tickets or sponsors bring in money.',
    services: ['After-work mixers', 'Ticketing', 'Sponsor outreach'],
    locations: ['austin', 'boston'], pricing: 'Commission on results', contact: 'Jordan Pike', daysAgo: 37,
  },
  // ---------- Networking: Event software ----------
  {
    id: 'l-es-1', company: 'RSVP Ridge', type: 'event-software',
    short: 'Simple sign-up pages and reminder emails for meet-ups and workshops. Works for any city and takes minutes to set up.',
    full: 'Create an event page, share a link and watch sign-ups arrive. Reminders go out automatically and you can export the guest list at any time.',
    services: ['Event pages', 'Reminder emails', 'Guest list export'],
    locations: ['austin', 'seattle'], remote: true, pricing: 'Monthly plan', contact: 'Nora Stein', daysAgo: 55,
  },
  {
    id: 'l-es-2', company: 'Badgeboard Check-in', type: 'event-software',
    short: 'Name badges and a quick check-in screen for events of up to 1,000 people. Works on a phone or tablet.',
    full: 'Print badges ahead of time or on the spot. Staff scan or search a name, and the guest list updates live for the whole team.',
    services: ['Badge printing', 'Check-in screen', 'Live guest list'],
    locations: ['chicago', 'boston'], remote: true, pricing: 'Monthly plan', contact: 'Felix Grant', daysAgo: 51,
  },
  {
    id: 'l-es-3', company: 'Boothlink Lead Capture', type: 'event-software',
    short: 'Lets exhibitors collect visitor details by scanning a code. You pay a small fee for each contact captured.',
    full: 'Staff scan a visitor badge, add a short note and the contact lands in a shared sheet. Teams can follow up the same evening.',
    services: ['Badge scanning', 'Visitor notes', 'Shared contact sheet'],
    locations: ['chicago', 'denver'], remote: true, pricing: 'Pay per lead', contact: 'Amelia Ross', daysAgo: 45,
  },
  {
    id: 'l-es-4', company: 'Hallway Matchmaker Tools', type: 'event-software',
    short: 'Suggests who guests should meet at your event, using short interest questions. Price depends on event size.',
    full: 'Guests answer five questions when they sign up. Our tool then suggests three people to meet and books short chats between sessions.',
    services: ['Interest questions', 'Meeting suggestions', 'Chat scheduling'],
    locations: ['mumbai', 'bengaluru'], remote: true, pricing: 'On request', contact: 'Karthik Subramanian', daysAgo: 38,
  },

  // ---------- Reselling: Secondhand selling ----------
  {
    id: 'l-sh-1', company: 'Second Spin Consignment', type: 'secondhand-selling',
    short: 'We sell your used clothing and accessories in Seattle and San Francisco. You keep a clear share of each sale.',
    full: 'Drop off or book a pickup. We clean, photograph and list each item, and send you a monthly statement.',
    services: ['Pickup and drop-off', 'Cleaning and photos', 'Monthly statement'],
    locations: ['seattle', 'san-francisco'], pricing: 'Commission on results', contact: 'Zoe Mitchell', daysAgo: 53,
  },
  {
    id: 'l-sh-2', company: 'Thrift Ladder Pickup', type: 'secondhand-selling',
    short: 'Pickup and resale of used furniture in Boston and Denver. We pay you after the item sells.',
    full: 'We collect, repair and list furniture on several channels. Sellers see the price history and get paid within a week of the sale.',
    services: ['Furniture pickup', 'Light repairs', 'Multi-channel listing'],
    locations: ['boston', 'denver'], pricing: 'Commission on results', contact: 'Oscar Bell', daysAgo: 48,
  },
  {
    id: 'l-sh-3', company: 'Purani Cheez Resale Hub', type: 'secondhand-selling',
    short: 'A resale hub for used electronics and appliances in Delhi and Mumbai. Pay a one-time fee to set up your own shop page.',
    full: 'We give you a ready shop page, a checklist for testing items and a simple warranty note. You list and sell with your own contact details.',
    services: ['Shop page', 'Item testing checklist', 'Warranty note'],
    locations: ['delhi', 'mumbai'], pricing: 'One-time fee', contact: 'Vikram Malhotra', daysAgo: 44,
  },
  {
    id: 'l-sh-4', company: 'Loop Gear Exchange', type: 'secondhand-selling',
    short: 'Used sports and outdoor gear buyers and sellers in Austin and Chicago, with a flat monthly seller plan.',
    full: 'Sellers list as many items as they like each month. We check photos, handle questions and arrange local pickup points.',
    services: ['Unlimited listings', 'Photo checks', 'Local pickup points'],
    locations: ['austin', 'chicago'], pricing: 'Monthly plan', contact: 'Liam Foster', daysAgo: 41,
  },
  // ---------- Reselling: Services for resellers ----------
  {
    id: 'l-sr-1', company: 'Parcel Pal Fulfilment', type: 'services-for-resellers',
    short: 'Storage, packing and shipping for online resellers in Chicago and Denver. Prices depend on parcel volume.',
    full: 'Send us your stock and we pack and ship every order the same day. You see stock levels and shipping status online.',
    services: ['Storage', 'Packing', 'Same-day shipping'],
    locations: ['chicago', 'denver'], pricing: 'On request', contact: 'Grant Holloway', daysAgo: 54,
  },
  {
    id: 'l-sr-2', company: 'Photo Booth for Sellers', type: 'services-for-resellers',
    short: 'Product photography for small resellers in Mumbai and Bengaluru, delivered in two days for one fixed fee per batch.',
    full: 'Send up to 50 items per batch. We shoot clean images on plain backgrounds and return them ready for your listings.',
    services: ['Product photos', 'Background clean-up', 'Two-day delivery'],
    locations: ['mumbai', 'bengaluru'], pricing: 'One-time fee', contact: 'Ishaan Reddy', daysAgo: 49,
  },
  {
    id: 'l-sr-3', company: 'Relist Bookkeeping', type: 'services-for-resellers',
    short: 'Remote bookkeeping for resellers: sales, costs and simple tax records, each month, in plain language.',
    full: 'We connect your sales sheets, match costs and send a short summary with your profit by product. Your records are always ready for your tax adviser.',
    services: ['Sales and cost records', 'Profit by product', 'Tax-ready summary'],
    locations: ['austin', 'seattle', 'boston'], remote: true, pricing: 'Monthly plan', contact: 'Claire Donovan', daysAgo: 46,
  },
  {
    id: 'l-sr-4', company: 'Returns Desk Pro', type: 'services-for-resellers',
    short: 'We handle returns for resellers in Austin and Seattle: inspecting items, refunding and relisting. Quote on request.',
    full: 'Customers send returns to our address. We check each item, report on the reasons and put good items back on sale.',
    services: ['Return inspection', 'Refund handling', 'Relisting'],
    locations: ['austin', 'seattle'], pricing: 'On request', contact: 'Evan Mercer', daysAgo: 40,
  },
  // ---------- Reselling: No-stock selling ----------
  {
    id: 'l-ns-1', company: 'Dropline Launchpad', type: 'no-stock-selling',
    short: 'Start an online shop without holding stock. We set up your store, products and supplier link for a monthly fee.',
    full: 'Pick products from our supplier list. Orders go straight to the supplier, who ships to your customer. We help with your first ten sales.',
    services: ['Store set-up', 'Supplier link', 'First ten sales help'],
    locations: ['austin', 'denver'], remote: true, pricing: 'Monthly plan', contact: 'Tessa Calloway', daysAgo: 56,
  },
  {
    id: 'l-ns-2', company: 'Shelf-Free Starter Kit', type: 'no-stock-selling',
    short: 'A one-time starter kit and course for selling products you never touch, with a supplier list for Pune and online.',
    full: 'The kit covers choosing products, setting prices and writing simple product pages. You also get a month of email support.',
    services: ['Starter course', 'Supplier list', 'Email support'],
    locations: ['pune'], remote: true, pricing: 'One-time fee', contact: 'Aarav Joshi', daysAgo: 50,
  },
  {
    id: 'l-ns-3', company: 'Zero Warehouse Co', type: 'no-stock-selling',
    short: 'We list your products from trusted makers in Hyderabad and Chennai. You earn a commission on every item sold.',
    full: 'There is no cost to join. Makers ship directly to buyers, and you receive your share each month with a plain statement.',
    services: ['Maker partnerships', 'Direct shipping', 'Monthly payout'],
    locations: ['hyderabad', 'chennai'], pricing: 'Commission on results', contact: 'Deepa Narayan', daysAgo: 47,
  },
  {
    id: 'l-ns-4', company: 'Partner Catalog Studio', type: 'no-stock-selling',
    short: 'A ready product catalogue from local makers in Boston and San Francisco that you can sell without buying stock.',
    full: 'We curate products, write the descriptions and take photos. You promote the catalogue and earn a share of each sale.',
    services: ['Curated catalogue', 'Descriptions and photos', 'Sales share'],
    locations: ['boston', 'san-francisco'], pricing: 'Commission on results', contact: 'Harper Quinn', daysAgo: 43,
  },
  // ---------- Reselling: Software and services ----------
  {
    id: 'l-sw-1', company: 'Listing Sync Tool', type: 'software-and-services',
    short: 'Write a product once and post it on several marketplaces. Stock counts update everywhere when something sells.',
    full: 'Connect your selling accounts, add your products and let the tool keep prices and stock aligned. It works in any country.',
    services: ['Multi-channel posting', 'Stock sync', 'Price rules'],
    locations: ['austin', 'chicago'], remote: true, pricing: 'Monthly plan', contact: 'Owen Prescott', daysAgo: 58,
  },
  {
    id: 'l-sw-2', company: 'Margin Meter Software', type: 'software-and-services',
    short: 'See your real profit on every item, after fees, shipping and returns. Simple dashboards for small resellers.',
    full: 'Upload your sales and costs, and the tool shows which products earn money and which do not. Reports are easy to share with partners.',
    services: ['Profit per item', 'Fee and shipping tracking', 'Shareable reports'],
    locations: ['seattle', 'bengaluru'], remote: true, pricing: 'Monthly plan', contact: 'Leah Winters', daysAgo: 52,
  },
  {
    id: 'l-sw-3', company: 'Resale Ops Setup', type: 'software-and-services',
    short: 'We set up your order, stock and customer sheets in Delhi and Bengaluru, then train your team in half a day.',
    full: 'You get a tested set of sheets and a short guide in plain language. Our trainer visits your office or joins by video.',
    services: ['Sheet set-up', 'Written guide', 'Half-day training'],
    locations: ['delhi', 'bengaluru'], pricing: 'One-time fee', contact: 'Rekha Pandey', daysAgo: 47,
  },
  {
    id: 'l-sw-4', company: 'Inventory Light', type: 'software-and-services',
    short: 'A light stock-keeping app for resellers in Denver and Austin, with low-stock alerts and barcode labels.',
    full: 'Count stock with a phone, print labels and get an alert before an item runs out. It is built for small teams, not big warehouses.',
    services: ['Phone stock counts', 'Barcode labels', 'Low-stock alerts'],
    locations: ['denver', 'austin'], remote: true, pricing: 'Monthly plan', contact: 'Cole Brennan', daysAgo: 42,
  },
];

export const SEED_LISTINGS: Listing[] = RAW.map(build);

// Names used by the demo guide, so the guide always matches the seeded data.
const nameOf = (id: string) => SEED_LISTINGS.find((l) => l.id === id)?.companyName ?? '';
export const DEMO_LISTING_NAMES = {
  insuranceAustin: nameOf('l-brooks-insurance'),
  eventsMumbai: nameOf('l-brooks-events'),
  resaleSeattle: nameOf('l-brooks-resale'),
};

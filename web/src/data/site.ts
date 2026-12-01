// Single source of truth for contact details, navigation and form endpoints.

export const site = {
  name: 'Mankatha',
  legalName: 'MANKATHA PVT LTD',
  regNo: 'PV00301318',
  registered: '19 May 2024',
  phone: '+94 77 116 4071',
  phoneHref: 'tel:+94771164071',
  whatsapp: 'https://wa.me/94771164071',
  email: 'mankathavvt@gmail.com',
  address: 'No 11, Modern Market, Valvettithurai, Jaffna, Sri Lanka',
  addressShort: 'No 11, Modern Market, Valvettithurai',
  mapLink: 'https://maps.google.com/?q=Modern+Market+Valvettithurai+Jaffna',
  mapEmbed: 'https://www.google.com/maps?q=Modern+Market,+Valvettithurai,+Jaffna,+Sri+Lanka&output=embed',
  youtubeId: 'eRBkr3NN2-E',
  hours: 'Mon – Fri · 8.00 am – 6.00 pm',
  bank: 'Peoples Bank, Valvettithurai',
};

// Google Apps Script endpoints used by the previous site. Field names are kept
// identical (Name, Email, PhoneNumber, Subject, Message …) so the existing sheets keep working.
export const endpoints = {
  contact: 'https://script.google.com/macros/s/AKfycbwVtvTc7VktWq0H6CYffT6xnO0sit_xM_X8ALDyHQBcv3PATSlIoI3odfK4ls61Sl82xg/exec',
  volunteer: 'https://script.google.com/macros/s/AKfycbwTynHMftIno4W_4OF-T0a2mpPArRSf4o8zS716ijIFRQL4cky1ruDIGQLgHWs4eUCVGg/exec',
  careers: 'https://script.google.com/macros/s/AKfycbzHXLv5gX8r73tG9CIgtGFP3G2NaI1xuJPr_Ui_dbaiJjGQ4IG61OT1GyeBU8-9U_155w/exec',
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; text?: string }[] };

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About', href: '/about',
    children: [
      { label: 'Overview', href: '/about', text: 'Who we are and why we exist' },
      { label: 'Our model', href: '/about/model', text: 'Shares, ownership and profits' },
      { label: 'Governance', href: '/about/governance', text: 'How we are run and held to account' },
      { label: 'Our people', href: '/about/people', text: 'The team behind Mankatha' },
      { label: 'Journey', href: '/about/journey', text: 'From an idea to a working farm' },
      { label: 'Heritage', href: '/about/heritage', text: 'The story behind the name' },
    ],
  },
  { label: 'The Farm', href: '/farm' },
  {
    label: 'Participate', href: '/participate',
    children: [
      { label: 'Overview', href: '/participate', text: 'Compare every way to take part' },
      { label: 'Become a shareholder', href: '/participate/shareholders', text: 'Up to 20 shares at Rs. 5,000' },
      { label: 'Permanent members', href: '/participate/membership', text: 'Our earliest supporters' },
      { label: 'Partners', href: '/participate/partners', text: 'Invest, joint venture or supply' },
    ],
  },
  { label: 'Updates', href: '/updates' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const footerCols = [
  { title: 'About', links: [['Overview', '/about'], ['Our model', '/about/model'], ['Governance', '/about/governance'], ['Our people', '/about/people'], ['Heritage', '/about/heritage']] },
  { title: 'Take part', links: [['Become a shareholder', '/participate/shareholders'], ['Partners', '/participate/partners'], ['Volunteer', '/volunteer'], ['Careers', '/careers'], ['Support', '/support']] },
  { title: 'Information', links: [['The Farm', '/farm'], ['Updates', '/updates'], ['Gallery', '/gallery'], ['Transparency', '/transparency'], ['FAQ', '/faq'], ['Contact', '/contact']] },
] as const;


export const team = [
  { name: 'Thevarajah Gnanaraj', role: 'Coordinator', creds: '', img: 'about-man' },
  { name: 'S. Aravinthan', role: '', creds: 'LLB · Master in Development Economics · PGD in Development Studies & Public Policy · BSc in Accounting & Financial Management · HNDA · MAAT', img: 'about-man1' },
  { name: 'Thevarajah Sivakumarasamy', role: '', creds: 'International Association of Book-keepers (IAB) · Institute of Financial Accountants (IFA, UK)', img: 'about-man2' },
  { name: 'Kavichelven', role: '', creds: 'Regional Manager, Hutch Telecom', img: 'about-man3' },
  { name: 'R. Luxmy', role: '', creds: 'BBA (Hons), specialising in Human Resource Management', img: 'about-man4' },
  { name: 'Hemaratha', role: '', creds: 'Diploma in English', img: 'about-man5' },
  { name: 'N. Luxmy', role: '', creds: 'Diploma in Midwifery', img: 'about-man6' },
];

export type GalleryItem = { img: string; cat: 'Farming' | 'Fishing' | 'Community'; alt: string };

export const gallery: GalleryItem[] = [
  { img: 'farming1', cat: 'Farming', alt: 'Green crop field under a blue sky' },
  { img: 'farming10', cat: 'Farming', alt: 'Aerial view of farmland at sunset' },
  { img: 'farming11', cat: 'Farming', alt: 'Farmer tending young plants by hand' },
  { img: 'farming12', cat: 'Farming', alt: 'Farmer standing in a green field' },
  { img: 'farming13', cat: 'Farming', alt: 'Farmer walking through a field' },
  { img: 'farming2', cat: 'Farming', alt: 'Workers in rows of crops' },
  { img: 'farming3', cat: 'Farming', alt: 'Cattle grazing on farmland' },
  { img: 'farming4', cat: 'Farming', alt: 'Farm workers in the field, black and white' },
  { img: 'farming7', cat: 'Farming', alt: 'Free-range hens' },
  { img: 'farming8', cat: 'Farming', alt: 'Cattle in a farm shed' },
  { img: 'farming9', cat: 'Farming', alt: 'Hands gathering fresh eggs from straw' },
  { img: 'farming5', cat: 'Fishing', alt: 'Fisherman casting a net at sunset' },
  { img: 'farming6', cat: 'Fishing', alt: 'Fisherman silhouetted against an orange sky' },
  { img: 'fishing1', cat: 'Fishing', alt: 'Fishing boat on calm water' },
  { img: 'fishing2', cat: 'Fishing', alt: 'Open land near the coast' },
  { img: 'fishing3', cat: 'Fishing', alt: 'Fishermen working with nets' },
  { img: 'gallery-img6', cat: 'Community', alt: 'Mankatha team members at the Valvettithurai office' },
  { img: 'gallery-img5', cat: 'Community', alt: 'Community meeting with members seated together' },
  { img: 'gallery-img1', cat: 'Community', alt: 'Members visiting the land' },
  { img: 'gallery-img2', cat: 'Community', alt: 'Members discussing plans on site' },
  { img: 'gallery-img3', cat: 'Community', alt: 'Members walking the land' },
  { img: 'gallery-img4', cat: 'Community', alt: 'Members gathered outdoors on the site' },
];

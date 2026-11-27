// Single source of truth for marketing-site copy. Mirrors the
// "Martellar Web Content-DB" Google Doc — edit copy here, not in components.

export type Faq = { q: string; a: string };
export type Titled = { title: string; text: string };

export const BRAND = "Martellar";

export const ROUTES = {
  whatsapp: "/whatsapp",
  sms: "/sms",
  email: "/email",
  industries: "/industries",
  pricing: "/pricing",
  about: "/about",
  contact: "/contact",
  faq: "/faq",
  blog: "/blog",
  privacy: "/privacy",
} as const;

// ---------------------------------------------------------------- Home
export const home = {
  keywords: [
    "Bulk Messaging & Customer Engagement Platform",
    "business communication platform",
    "whatsapp business api",
    "email marketing software",
    "customer engagement platform",
  ],
  eyebrow: "Smarter business communication starts here",
  h1: "Your Complete Bulk Messaging & Customer Engagement Platform",
  intro:
    "Reach more customers and build better connections through bulk WhatsApp, SMS and Email messaging. With AI-powered personalisation, Martellar helps you respond to email enquiries with relevant answers and identify interested leads from WhatsApp and SMS responses.",
  beginning: {
    title: "Sending Messages Is Just the Beginning. What Happens Next Matters.",
    paragraphs: [
      "Reaching customers through bulk messaging is only one part of business communication. The real challenge begins when customers start responding. Businesses need to answer customer enquiries, understand their interests and identify potential leads without missing valuable opportunities.",
      "Managing every response manually can take time and make it harder to keep conversations moving. That's where smarter customer engagement makes a difference. Businesses need more than a way to send messages; they need a better way to understand and manage the responses that follow.",
    ],
  },
  channels: {
    title: "One Platform, Three Messaging Channels & Better Customer Connections.",
    text: "Manage your business communication in one place with Martellar, a Bulk Messaging & Customer Engagement Platform designed to help you reach customers through the channels they use every day. Whether you want to share updates, promote offers or connect with potential customers, choose the right channel for every conversation.",
    closing:
      "One platform to manage your messaging. More meaningful ways to connect with your customers.",
    items: [
      {
        key: "whatsapp",
        title: "Bulk WhatsApp Messaging",
        text: "Connect with customers through WhatsApp to share updates, offers and important messages. With WhatsApp Business API, reach your audience at scale and identify interested prospects through their responses.",
        href: ROUTES.whatsapp,
      },
      {
        key: "sms",
        title: "Bulk SMS Messaging",
        text: "Send timely messages, promotions, reminders and important updates directly to your customers. Make every SMS campaign count by recognising responses from people who show interest in your offerings.",
        href: ROUTES.sms,
      },
      {
        key: "email",
        title: "Bulk Email Messaging",
        text: "Share detailed updates, newsletters, product information and promotional campaigns through bulk email. Martellar’s AI-powered personalisation helps respond to customer enquiries with relevant information, making every email interaction more meaningful.",
        href: ROUTES.email,
      },
    ],
  },
  ai: {
    title: "AI That Understands What Happens After You Send a Message",
    text: "Not every customer response needs the same kind of attention. With AI built into Martellar, each messaging channel serves a different purpose. From answering email enquiries with relevant information to identifying interested prospects through WhatsApp and SMS, AI helps businesses make more of every customer interaction.",
    cta: "Discover How Martellar's AI Works",
    items: [
      {
        n: "01",
        title: "AI-Powered Email Personalisation",
        tagline: "Turn customer enquiries into meaningful conversations.",
        text: "When customers reply to your bulk emails with questions, Martellar's AI analyses the enquiry against your business database and provides a personalised answer based on the available information. Whether someone asks about pricing, product details or colour availability, they receive a relevant response instead of a generic reply.",
      },
      {
        n: "02",
        title: "AI-Powered Lead Identification for WhatsApp & SMS",
        tagline: "Recognise interest and identify potential leads.",
        text: "When customers respond to your bulk WhatsApp or SMS campaigns, Martellar's AI analyses their responses to understand their level of interest. Contacts who show interest are automatically identified and marked as leads, helping your business focus on people who are more likely to take the next step.",
      },
    ],
  },
  how: {
    title: "See How It Works",
    text: "Getting started with smarter business communication and customer engagement is simple. Choose your channel, send your campaign and let Martellar help you make sense of the responses.",
    steps: [
      { title: "Choose Your Channel", text: "Pick WhatsApp, SMS or Email based on how you want to reach your customers." },
      { title: "Create & Send Your Campaign", text: "Prepare your message, add your audience and send your campaign." },
      { title: "Receive Customer Responses", text: "Let customer replies and enquiries come in through your chosen channel." },
      { title: "Let AI Do Its Part", text: "AI analyses email enquiries for personalised answers, while WhatsApp and SMS responses are checked for customer interest." },
      { title: "Review the Outcomes", text: "Get relevant email replies and identify interested WhatsApp and SMS contacts as potential leads." },
    ],
  },
  features: {
    title: "Everything You Need for Smarter Customer Communication",
    text: "Make everyday business communication simpler with tools that help you reach customers, manage campaigns and understand their responses.",
    items: [
      { title: "Multi-Channel Campaigns", text: "Create and send bulk WhatsApp, SMS and Email campaigns from one platform." },
      { title: "Customer Database Integration", text: "Use your business database to support relevant, personalised email responses." },
      { title: "AI-Powered Email Responses", text: "Analyse customer enquiries and provide answers based on available business information." },
      { title: "Smart Lead Identification", text: "Identify interested contacts from WhatsApp and SMS responses and mark them as leads." },
      { title: "Better Customer Engagement", text: "Make customer responses more meaningful and help your team focus on potential opportunities." },
    ] as Titled[],
  },
  useCases: {
    eyebrow: "Business Use Cases",
    title: "See How Martellar Makes Everyday Customer Conversations More Valuable",
    text: "From answering product enquiries to spotting potential customers, Martellar helps businesses make better use of every response.",
    items: [
      { channel: "email", title: "When Customers Ask About Products or Pricing", text: "A customer replies to your bulk email asking about product details, pricing or availability. Martellar’s AI uses your business database to provide a relevant, personalised answer." },
      { channel: "whatsapp", title: "When WhatsApp Responses Show Purchase Interest", text: "A customer responds to your WhatsApp campaign showing interest in a product or service. Martellar’s AI identifies their interest and marks them as a potential lead." },
      { channel: "sms", title: "When SMS Responses Turn into Opportunities", text: "Someone replies to your SMS offer asking for more details or showing interest in your service. Martellar’s AI recognises the response and marks the contact as a lead." },
    ],
  },
  who: {
    title: "Who Can Use Martellar?",
    text: "Martellar is a customer engagement platform designed for businesses across industries, including:",
    items: [
      "E-commerce", "Education", "Healthcare", "Real Estate", "Travel & Tourism", "Retail & Businesses",
      "Banking & Finance", "Insurance", "Automotive & Dealerships", "Hotels & Hospitality",
      "Restaurants & Food Services", "Fitness & Wellness", "Beauty & Salon Services",
      "Professional Services & Consulting", "IT & Software Companies", "Manufacturing & Distribution",
      "Logistics & Transportation", "Events & Entertainment", "Recruitment & HR", "Telecommunications",
      "Home Services & Maintenance", "Jewellery & Fashion", "B2B & Wholesale Businesses",
      "Coaching & Training Institutes",
    ],
  },
  plansIntro: {
    title: "Plans That Grow with Your Business",
    text: "Whether you're just getting started or managing communication at scale, Martellar has a plan to match your business needs.",
    cta: "Explore All Pricing Plans",
  },
  faqTitle: "Frequently Asked Questions",
  faqs: [
    { q: "Is Martellar capable of sending messages via WhatsApp, SMS, and Email?", a: "Yes! Martellar combines these three platforms into one, enabling you to communicate with customers via WhatsApp, SMS, and Email based on your preferences." },
    { q: "When customers reply, how does Martellar use AI?", a: "The answer depends on the channel used. When clients send an email inquiry, Martellar's AI consults the company's records in order to offer a properly tailored response. For SMS and WhatsApp, it uses customer replies to learn who may be interested in your offering." },
    { q: "Will Martellar help me find prospective clients?", a: "The answer is yes! Once a person expresses interest in your SMS or WhatsApp ad, Martellar's AI recognises this person and marks them as a possible customer. That is a great way of identifying people interested in buying from you." },
    { q: "Is it simple to start with Martellar?", a: "Certainly! Just select the package that works best for your business, and then begin using your choice of communication platforms. You can quickly start reaching your customers from a single outlet." },
    { q: "What are Martellar’s prices and what support will I receive?", a: "Martellar offers three different packages: Starter for ₹999/month, Growth for ₹2,999/month, and Enterprise for ₹9,999/month. Each package has its own messaging limits and support options, so you can choose the best package for your needs." },
  ] as Faq[],
  finalCta: {
    title: "Ready to Make Every Customer Conversation Count?",
    text: "Bring your WhatsApp, SMS and Email communication together with Martellar. Reach more customers, respond to their enquiries and identify potential leads with AI-powered support.",
    closing: "Make business communication simpler and customer connections more meaningful.",
  },
};

// ------------------------------------------------------------ Channel pages
export type ChannelPageContent = {
  key: "whatsapp" | "sms" | "email";
  metaTitle: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string[];
  tagline?: string;
  sections: {
    id: string;
    title: string;
    text?: string;
    layout: "cards" | "steps" | "list";
    items: Titled[];
    closing?: string;
  }[];
  faqTitle: string;
  faqs: Faq[];
  finalCta: { title: string; text: string };
  email?: {
    reply: { title: string; text: string; points: Titled[] };
    examples: { title: string; text: string; closingTitle: string; closingText: string; items: Titled[] };
    benefits: { title: string; text: string; items: string[] };
  };
};

export const whatsappPage: ChannelPageContent = {
  key: "whatsapp",
  metaTitle: "Bulk WhatsApp Messaging & WhatsApp Business API in India",
  keywords: [
    "whatsapp business api in india",
    "best whatsapp api provider in india",
    "whatsapp api in india",
    "whatsapp api provider in india",
    "whatsapp business api provider in india",
    "best whatsapp business api provider in india",
  ],
  eyebrow: "WhatsApp Business Messaging",
  h1: "Bulk WhatsApp Messaging That Helps You Reach and Identify Interested Customers",
  intro: [
    "Reach more customers, share your offers and start meaningful conversations with bulk WhatsApp messaging. With Martellar's WhatsApp Business API in India, you can send campaigns at scale while AI analyses customer responses and identifies interested contacts as potential leads.",
    "Looking for a reliable WhatsApp API provider in India? Discover a smarter way to manage your business messaging and customer enquiries with Martellar.",
  ],
  sections: [
    {
      id: "connect",
      title: "Make WhatsApp a Better Way to Connect with Customers",
      text: "From sharing offers and product updates to sending order confirmations and reminders, WhatsApp helps businesses stay connected with customers. With Martellar's WhatsApp Business API in India, you can send bulk messages, keep customers informed and identify interested prospects through AI-powered lead identification.",
      layout: "list",
      items: [],
    },
    {
      id: "capabilities",
      title: "Core WhatsApp Messaging Capabilities",
      layout: "cards",
      items: [
        { title: "Bulk Campaign Messaging", text: "Reach multiple customers at once with promotional messages and business updates." },
        { title: "Template Messaging", text: "Use approved message templates to communicate with customers." },
        { title: "Transactional Notifications", text: "Keep customers informed with important updates and notifications." },
        { title: "Customer Response Analysis", text: "Understand customer responses with AI-powered analysis." },
        { title: "Smart Lead Identification", text: "Identify interested customers and automatically mark them as potential leads." },
        { title: "Delivery Tracking", text: "Keep track of message delivery status and campaign progress." },
      ],
    },
    {
      id: "ai",
      title: "AI-Powered Lead Identification",
      text: "With Martellar's WhatsApp Business API in India, it's easier to spot customer interest and make the most of every campaign response.",
      layout: "cards",
      items: [
        { title: "Know Who's Interested", text: "AI looks at customer replies to understand who's showing interest in your products or services." },
        { title: "Find Potential Customers", text: "Interested contacts are automatically marked as leads, so you can easily spot them." },
        { title: "Spend Less Time Sorting Replies", text: "No need to go through every response manually to find people who might be interested." },
        { title: "Focus on Meaningful Follow-Ups", text: "Give more attention to customers who are ready to know more about your offerings." },
      ],
    },
    {
      id: "use",
      title: "How Can Your Business Use WhatsApp Messaging?",
      text: "With Martellar's WhatsApp Business API in India, staying connected with your customers feels simpler and more personal.",
      layout: "cards",
      items: [
        { title: "Share Special Offers", text: "Let customers know about your latest deals, discounts and festive offers." },
        { title: "Announce New Products", text: "Get the word out when you launch something new." },
        { title: "Answer Customer Enquiries", text: "Help people get the details they need before making a decision." },
        { title: "Send Timely Reminders", text: "Keep customers updated about appointments, bookings and important dates." },
        { title: "Stay in Touch with Follow-Ups", text: "Reconnect with people who've shown interest and keep the conversation going." },
      ],
    },
    {
      id: "how",
      title: "How Does It Work?",
      text: "Getting started with Martellar is easy. Just follow a few simple steps to reach customers and find people who are interested in what you offer.",
      layout: "steps",
      items: [
        { title: "Create Your Campaign", text: "Write your message and select the customers you want to reach." },
        { title: "Send Your Messages", text: "Share your offers, updates or news with your WhatsApp audience." },
        { title: "Hear Back from Customers", text: "Receive replies from people who have questions or want to know more." },
        { title: "Let AI Understand Their Interest", text: "AI goes through the responses to recognise who is interested in your products or services." },
        { title: "Find Your Potential Leads", text: "Interested contacts are marked as leads, so you know whom to follow up with." },
      ],
    },
  ],
  faqTitle: "Commonly Asked Questions",
  faqs: [
    { q: "What is the WhatsApp Business API and how can it benefit my company?", a: "It allows businesses to effectively communicate with their customers through WhatsApp. This includes anything from sending offers to sharing updates or answering questions." },
    { q: "Can Martellar be used to send mass messages over WhatsApp?", a: "Yes! Using Martellar, you can send informative messages about your company to numerous clients at the same time." },
    { q: "In what manner is lead identification conducted by Martellar's AI?", a: "AI processes responses received through WhatsApp campaigns and identifies the interested parties as leads to facilitate the process of following up." },
    { q: "Is it possible to use Martellar's WhatsApp service for business in India?", a: "Yes, Martellar provides WhatsApp service for business use in India. For further details on set-up and operational features of this service, please contact our office." },
    { q: "How do I start with Martellar's platform?", a: "All you need to do is to contact us, write an application and select an appropriate plan for using WhatsApp messaging service." },
  ],
  finalCta: {
    title: "Ready to Connect with More Customers?",
    text: "Make your business communication easier with Martellar. Send bulk WhatsApp messages, understand customer interest and find potential leads with AI-powered support.",
  },
};

export const smsPage: ChannelPageContent = {
  key: "sms",
  metaTitle: "Bulk SMS Service Provider in India",
  keywords: [
    "best bulk sms service provider in India",
    "bulk sms service provider in India",
    "sms gateway in India",
    "sms api in India",
    "top 10 bulk sms service provider in India",
  ],
  eyebrow: "Bulk SMS Messaging",
  h1: "Bulk SMS Service Provider in India for Smarter Customer Communication",
  intro: [
    "Have something important to share? Reach your customers with bulk SMS campaigns for offers, updates and business messages. With Martellar, AI also helps you spot interested customers from their replies and mark them as potential leads.",
    "Looking for a reliable bulk SMS service provider in India? Make customer communication simpler with Martellar.",
  ],
  sections: [
    {
      id: "capabilities",
      title: "Core SMS Messaging Capabilities",
      text: "Make it easier to reach customers with messages that keep them informed and connected.",
      layout: "cards",
      items: [
        { title: "OTP Messages", text: "Help customers verify their accounts with quick one-time passwords." },
        { title: "Transactional SMS", text: "Keep customers updated with order confirmations, important alerts and service updates." },
        { title: "Promotional SMS", text: "Share your latest offers, discounts and new launches with your audience." },
        { title: "Delivery Reports", text: "Check whether your messages have been successfully delivered." },
        { title: "Reach More Customers", text: "Connect with customers across supported networks and locations." },
      ],
    },
    {
      id: "ai",
      title: "Find Interested Customers with AI-Powered Lead Identification",
      text: "With Martellar, your bulk SMS campaigns do more than share messages. They help you find customers who are interested in your business.",
      layout: "cards",
      items: [
        { title: "Know Who's Interested", text: "AI reads customer replies to your SMS campaigns and picks out people who show interest in what you offer." },
        { title: "Spot Potential Leads", text: "Contacts who show interest are automatically marked as leads, so they're easier to identify." },
        { title: "Make Follow-Ups Easier", text: "No need to go through every reply yourself. Focus on customers who want to know more." },
      ],
    },
    {
      id: "use",
      title: "How Can Your Business Use Bulk SMS?",
      layout: "cards",
      items: [
        { title: "Quick Verification", text: "Send OTPs to help customers verify their accounts easily." },
        { title: "Appointment Reminders", text: "Give customers a quick reminder before their scheduled appointments." },
        { title: "Important Alerts", text: "Keep customers updated whenever there's something they need to know." },
        { title: "Special Offers", text: "Share discounts and deals your customers won't want to miss." },
        { title: "Promotions & New Launches", text: "Tell your audience about new products, services and exciting offers." },
        { title: "Service Updates", text: "Keep customers informed about their orders, payments and service requests." },
      ],
    },
    {
      id: "how",
      title: "How Does It Work?",
      text: "Getting your SMS campaign up and running is easy. Here's how Martellar helps you reach customers and find people who are interested in your business.",
      layout: "steps",
      items: [
        { title: "Prepare Your Message", text: "Write your SMS and select the customers you want to reach." },
        { title: "Send It Out", text: "Share your latest offers, updates or important messages with your audience." },
        { title: "Hear Back from Customers", text: "Receive replies from people who want to know more." },
        { title: "Let AI Check the Responses", text: "AI looks at the replies to understand who's showing interest." },
        { title: "Find Your Potential Leads", text: "Interested customers are marked as leads, so you know who to follow up with." },
      ],
    },
  ],
  faqTitle: "Frequently Asked Questions",
  faqs: [
    { q: "What can be done using bulk SMS?", a: "Promotions, one-time passwords, reminders regarding appointments, updates regarding orders, and other critical notifications can all be sent through bulk SMS." },
    { q: "Is it possible to send bulk messages to a number of customers simultaneously?", a: "Yes; thanks to Martellar's service, you can send bulk messages to numerous customers at the same time, making it easy to deliver information and promotions to them." },
    { q: "How does Martellar's AI determine which customers are interested?", a: "AI monitors SMS messaging and finds people who are interested in purchasing a given product or service." },
    { q: "What is an SMS API, and why should I use it for my business?", a: "SMS API provides a platform for sending bulk messages at once through software, which simplifies bulk business messaging." },
    { q: "How can I sign up with Martellar?", a: "You can choose the plan that suits your needs best, and a member of the Martellar team will assist you in using the platform effectively." },
  ],
  finalCta: {
    title: "Ready to Reach More Customers?",
    text: "Start using Martellar to improve your SMS campaigns. The AI technology will help you send large numbers of SMS messages, monitor customer engagement, and create opportunities for generating leads.",
  },
};

export const emailPage: ChannelPageContent = {
  key: "email",
  metaTitle: "Bulk Email Software & Email Marketing Platform",
  keywords: [
    "bulk email software",
    "email marketing platform",
    "bulk email marketing",
    "mass email sender",
    "bulk email sender",
  ],
  eyebrow: "Bulk Email Messaging",
  h1: "Bulk Email Messaging That Makes Every Reply More Relevant",
  intro: [
    "Sending emails to a large audience is easy. But what happens when customers start replying with questions? That's where Martellar’s Bulk Email Messaging makes a difference. Its AI understands what customers are asking and uses your business database to provide relevant, personalised answers. Whether someone wants to know a product's price, available colours or other details, they get a response that addresses their question.",
  ],
  sections: [
    {
      id: "loop",
      title: "Keep Your Customers in the Loop",
      text: "A quick email can go a long way in keeping customers informed. It lets them know about your latest offers, keeps them updated on what's happening with your business and makes sure important details don't go unnoticed. Businesses use bulk email for all kinds of everyday communication, whether it's promoting a new product, announcing a special offer, sending a newsletter or confirming an order. With Martellar, you can manage these emails from one place instead of sending them individually. As a bulk email messaging software and email marketing platform, Martellar makes it easier to reach a large audience and stay connected without making email communication complicated.",
      layout: "list",
      items: [],
    },
    {
      id: "manage",
      title: "Make Email Communication Easier to Manage",
      layout: "cards",
      items: [
        { title: "Promote Your Business", text: "Got a special offer or something new to announce? Use bulk email marketing to share the news with your customers and let more people know what your business has to offer." },
        { title: "Keep Customers Updated", text: "Customers appreciate knowing what's happening. Send important emails such as order confirmations, account updates and other service-related information to keep them in the loop." },
        { title: "Spend Less Time Creating Emails", text: "You don't have to start from scratch every time. If Martellar's template feature is enabled, you can use ready-made email templates to put your messages together more easily." },
        { title: "See How Your Campaigns Are Doing", text: "Wondering whether your emails are reaching people and getting attention? Campaign analytics can help you understand how your emails are performing and what you might improve next time." },
        { title: "Reach More People at Once", text: "Sending emails one by one can take up a lot of time. Martellar's bulk email sender helps you reach a large number of recipients together, making mass email communication easier to manage." },
      ],
    },
  ],
  faqTitle: "Frequently Asked Questions About Bulk Email Messaging",
  faqs: [
    { q: "What can I use bulk email messaging for?", a: "Bulk email messaging allows companies to message many customers at once. Bulk email messaging can be used to inform customers about upcoming promotions, to announce the launch of new products, to send newsletters, to acknowledge orders and for important business communications." },
    { q: "How is Martellar different from a regular bulk email sender?", a: "Traditional bulk email services can help you send bulk messages to multiple recipients. Martellar goes beyond traditional bulk email systems by utilising AI that can read customer replies, check your business database and answer questions asked by customers." },
    { q: "Can Martellar answer customer questions automatically when they reply to an email?", a: "Yes. In the event a customer poses a question via their response, Martellar's AI will check the business database to provide the most appropriate answer from among the available options. This may include information about product prices, availability, options and any offered services." },
    { q: "What information does AI use to prepare personalised email replies?", a: "AI relies on the information that is stored in your own company database. That is, if a customer has a question about the pricing of a product, or if they want to know what colours are available, it obtains this information before proceeding to reply." },
    { q: "Is Martellar suitable for businesses that send emails regularly?", a: "Definitely. Companies can also use Martellar for email marketing purposes, such as sending newsletters or customer updates. Its bulk email message software makes it possible to manage different communication campaigns from one dashboard." },
    { q: "How do I choose the right email marketing platform for my business?", a: "It is important to look for a platform that simplifies the process of emailing. In addition to this, it should also accommodate the form of interaction your company needs. If you also require customer support, then think about the way this platform works." },
  ],
  finalCta: {
    title: "Ready to Make Your Email Communication Smarter?",
    text: "Don't let customer questions get lost after your next email campaign. See how Martellar helps you reach customers and respond to their enquiries with AI-powered personalisation.",
  },
  email: {
    reply: {
      title: "Different Customers, Different Questions. More Relevant Replies.",
      text: "Not every customer who replies to your email wants to know the same thing. One might ask about a product's price, another about available colours, while someone else may want to know more before making a purchase. Giving everyone the same reply simply doesn't make sense. Martellar makes these conversations easier to handle. When a customer replies to your bulk email, AI reads their question, checks your business database and uses the available information to prepare a response that addresses their specific query. With Martellar, your email campaigns don't have to end with a crowded inbox. You can make better use of the information already available in your business and give customer enquiries the attention they deserve.",
      points: [
        { title: "Questions about products", text: "If someone asks about a product's features or available colours, AI looks up the relevant details in your database." },
        { title: "Questions about pricing", text: "If a customer wants to know the cost of one item or multiple units, AI uses your available pricing information to prepare an answer." },
        { title: "Replies that feel relevant", text: "Instead of sending the same response to everyone, AI prepares answers based on what each customer wants to know." },
      ],
    },
    examples: {
      title: "What Happens When Your Customers Hit Reply?",
      text: "Instead of leaving every question for your team to handle, Martellar's AI can use your business database to prepare relevant replies.",
      closingTitle: "Make Every Customer Reply Count",
      closingText:
        "These small questions can often make the difference between a customer moving ahead or looking elsewhere. With Martellar, AI helps your business respond to individual enquiries even after a bulk email campaign has reached a large audience.",
      items: [
        { title: "Do you have this in another colour?", text: "A customer likes a product but wants to know if it's available in red, blue or black. AI checks the product details in your business database and prepares a reply with the available options." },
        { title: "How much will it cost if I order three?", text: "A customer is interested but wants to know the price for a larger quantity. AI checks your configured pricing information and prepares an answer based on the available details." },
        { title: "Does this laptop come with 16GB RAM?", text: "Before placing an order, a customer wants to be sure about the specifications. AI looks up the product information and uses the available details to answer." },
        { title: "What exactly is included in your AMC package?", text: "A potential customer wants to understand what your annual maintenance service covers. AI checks your configured service details and prepares a relevant response." },
        { title: "Do you offer home delivery in my area?", text: "A customer is ready to order but wants to check delivery availability first. AI uses the delivery information available in your business database to respond." },
      ],
    },
    benefits: {
      title: "Make Everyday Email Work Easier",
      text: "With AI helping you handle customer enquiries, you can spend less time answering the same questions and more time focusing on your business. Martellar's bulk email messaging software makes bulk email marketing easier to manage while helping you respond to customers in a more personal way.",
      items: [
        "Replies That Feel Personal", "Less Time on Replies", "Fewer Repeated Questions", "Quicker Customer Answers",
        "Easier Enquiry Management", "Better Customer Conversations", "More Time for Your Team", "Less Manual Follow-Up",
      ],
    },
  },
};

// ------------------------------------------------------------- Industries
export const industriesPage = {
  h1: "Every Business Has a Different Story to Tell. We Help You Share It.",
  intro:
    "Every business has its own way of connecting with customers. With Martellar, you can use WhatsApp, SMS and Email to reach people, answer their questions and find customers who are genuinely interested in what you offer.",
  gridTitle: "Industries We Empower Through Better Communication",
  items: [
    { name: "Ecommerce & Retail", text: "Bulk messaging solutions for Ecommerce & retail to answer product questions and connect with customers ready to buy." },
    { name: "Education", text: "Bulk messaging platform for education industry institutions, academies and more to share course details and connect with students exploring their options." },
    { name: "Healthcare", text: "Business communication solutions for healthcare industry to keep patients informed and respond to service enquiries." },
    { name: "Real Estate", text: "Bulk messaging solutions for real estate to share property details and find buyers looking for their next home." },
    { name: "Travel & Hospitality", text: "Bulk messaging platform for travel and hospitality businesses to showcase travel packages and connect with people planning a trip." },
    { name: "Restaurants & Food", text: "Business communication solutions for restaurants and food businesses to share menu updates, special offers and respond to customer enquiries." },
    { name: "Fitness & Wellness", text: "Bulk messaging solutions for the fitness and wellness industry to promote memberships, share class details and connect with potential members." },
    { name: "Beauty & Personal Care", text: "Bulk messaging platform for beauty and wellness businesses to introduce their services, share offers and answer customer questions." },
    { name: "Automotive", text: "Business communication solutions for automotive businesses to share vehicle details, promote offers and connect with interested buyers." },
    { name: "Professional Services", text: "Bulk messaging solutions for professional services providing companies to help them explain their services and stay connected with prospective clients." },
    { name: "Manufacturing & Wholesale", text: "Bulk messaging platform for manufacturing & wholesale businesses to share product information, pricing details and updates with business buyers." },
    { name: "Events & Entertainment", text: "Business communication solutions for the events and entertainment industry to spread the word about upcoming events and connect with interested attendees." },
    { name: "Banking & Financial Services", text: "Bulk messaging solutions for banking and financial services to share service information and respond to customer enquiries." },
    { name: "Insurance", text: "Bulk messaging platform for insurance companies to explain policy details and connect with interested customers." },
    { name: "Recruitment & HR", text: "Business communication for recruitment & HR departments to share job openings and connect with potential applicants." },
    { name: "IT & Software", text: "Bulk messaging solutions for the IT & software industry to introduce software solutions and answer product enquiries." },
    { name: "Jewellery & Fashion", text: "Bulk messaging platform for jewellery and fashion companies to showcase new collections and respond to product questions." },
    { name: "Logistics & Transportation", text: "Business communication solutions for logistics and transportation businesses to share service updates and respond to delivery enquiries." },
    { name: "Home Services", text: "Bulk messaging solutions for companies providing home services to promote available services and connect with potential customers." },
    { name: "Coaching & Training", text: "Bulk messaging platform for coaching and training companies to share programme details and identify interested learners." },
  ],
};

// ---------------------------------------------------------------- Pricing
export type Plan = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  action: "signup" | "contact";
};

export const pricingPage = {
  h1: "The Right Plan for the Way You Do Business",
  intro:
    "Whether you're just getting started or communicating with customers at a larger scale, there's a plan to suit your needs. Choose the one that works for your business and get started with WhatsApp, SMS and Email messaging through Martellar.",
  choose: {
    eyebrow: "Choose Your Plan",
    title: "Simple Plans. Clear Allowances. More Ways to Connect.",
    text: "Every business has different communication needs. That's why Martellar offers different plans to help you choose how much messaging you need across WhatsApp, SMS and Email.",
  },
  plans: [
    {
      name: "Starter",
      price: "₹999",
      blurb: "A good place to begin if you're looking to bring your business communication together in one platform.",
      features: ["500 WhatsApp messages", "1,000 Email messages", "200 SMS messages", "Core workflows", "Standard support", "1 team seat"],
      cta: "Get Started",
      action: "signup",
    },
    {
      name: "Growth",
      price: "₹2,999",
      blurb: "For businesses that communicate with customers regularly and need more room to grow their campaigns.",
      features: ["2,500 WhatsApp messages", "5,000 Email messages", "1,000 SMS messages", "Advanced workflows", "Priority support", "Analytics and reporting", "5 team seats"],
      cta: "Choose Growth",
      highlighted: true,
      action: "signup",
    },
    {
      name: "Enterprise",
      price: "₹9,999",
      blurb: "For businesses with higher messaging needs that want additional support and flexibility as they grow.",
      features: ["10,000 WhatsApp messages", "25,000 Email messages", "5,000 SMS messages", "Dedicated account support", "SLAs and uptime guarantees", "Custom integrations", "Unlimited team seats"],
      cta: "Talk to Sales",
      action: "contact",
    },
  ] as Plan[],
  compare: {
    eyebrow: "Compare Plans",
    title: "Find the Plan That Works Best for You",
    // "Ask our team" stands in for cells the source doc marks "To confirm".
    rows: [
      ["Monthly price", "₹999", "₹2,999", "₹9,999"],
      ["WhatsApp messages", "500", "2,500", "10,000"],
      ["Email messages", "1,000", "5,000", "25,000"],
      ["SMS messages", "200", "1,000", "5,000"],
      ["Workflows", "Core", "Advanced", "Ask our team"],
      ["Support", "Standard", "Priority", "Dedicated"],
      ["Analytics & Reporting", "Ask our team", "Included", "Ask our team"],
      ["Team seats", "1", "5", "Unlimited"],
      ["Custom integrations", "Ask our team", "Ask our team", "Included"],
    ],
  },
  which: {
    eyebrow: "Which Plan Is Right for Your Business?",
    title: "Every Business Has Different Needs. Find the Plan That Fits Yours.",
    text: "Not sure which plan to pick? Think about how many customers you reach, how often you send messages and the kind of support you need. Here's a simple way to decide.",
    items: [
      { title: "Starter – A Good Place to Begin", text: "Just getting started with bulk messaging? If you have a smaller customer base and don't need to send messages too often, Starter gives you the essentials to get going with Martellar." },
      { title: "Growth – When Your Business Needs More", text: "As your customer base grows, so do your communication needs. Growth gives you higher messaging limits and additional features to help you manage your campaigns more comfortably." },
      { title: "Enterprise – For Larger Business Needs", text: "Have a larger audience or a team that handles customer communication? Enterprise offers higher messaging limits, dedicated support and custom integrations to support your business needs." },
    ] as Titled[],
  },
  know: {
    title: "A Few Things to Know Before You Subscribe",
    text: "Before choosing a plan, it's worth knowing how your messages, payments and additional usage work. Here are a few things to keep in mind:",
    items: [
      { title: "Billing & Renewal", text: "Know when your plan starts, when you'll be charged and how renewals work." },
      { title: "Monthly Message Limits", text: "Each plan includes a set number of WhatsApp, SMS and Email messages. Choose one based on how much your business usually communicates." },
      { title: "Extra Messages", text: "Need to send more than your plan allows? Check the charges and options available for additional usage." },
      { title: "Unused Messages", text: "Wondering what happens to messages you haven't used? Check whether they carry forward to the next billing cycle or expire." },
      { title: "Other Charges", text: "Taxes, channel-provider fees or additional integration costs may apply, so it's good to know about these before subscribing." },
      { title: "AI Features", text: "Want to use AI-powered Email personalisation or WhatsApp/SMS lead identification? Check which features are included in your chosen plan and whether any usage limits apply." },
    ] as Titled[],
  },
  faqTitle: "Questions About Plans, Payments and Usage?",
  faqs: [
    { q: "Which Martellar plan should I choose?", a: "Well, it depends on the volume of messages you send and the frequency of interaction with your customers. If your business needs only minor messaging, the Starter is the best option, while the Growth option provides greater allowances. The Enterprise option is for companies that need more than that." },
    { q: "Can I use WhatsApp, SMS and Email under one plan?", a: "Yes, the plans featured allow for messaging using all three mediums. The number of messages you can send will depend on the selected plan." },
    { q: "What happens when I use all my monthly messages?", a: "Every plan has monthly limits on messages that can be sent. If you go over this limit, you may need to pay for that excess or upgrade your plan. So check the relevant policy before buying." },
    { q: "Can I change my plan as my business grows?", a: "When there is a growing need for messaging solutions, one may consider switching to a different business plan with more options. The Martellar team can be contacted for information on the available upgrade options that one can utilise to enhance their messaging experience." },
    { q: "Are AI-powered features included in every plan?", a: "Martellar provides AI-enabled email personalisation and WhatsApp/SMS lead detection. The presence and maximum allowance for use may differ from one plan to another; thus, it is recommended to confirm this information before making any purchase." },
    { q: "Are there any additional charges apart from the monthly plan price?", a: "Various forms of additional charges may occur depending on the selected business plan and utilised services; these could include taxes, costs associated with additional messaging, channel-provider fees and custom integrations. In order to have more details on the amount of the potential costs that may be charged and to be more informed on the overall plan fee, one may contact the Martellar team." },
  ] as Faq[],
  finalCta: {
    title: "Have Questions About Which Plan Is Right for You?",
    text: "Choosing a messaging plan shouldn't be complicated. Tell us a little about your business and how you communicate with customers. Our team will help you understand the available options and find a plan that fits your needs.",
  },
};

// ------------------------------------------------------------------ About
export const aboutPage = {
  h1: "Better Conversations Begin with Better Communication.",
  intro:
    "At Martellar, we believe business communication should do more than deliver messages. It should help businesses understand their customers, respond to their needs and build stronger connections along the way.",
  blocks: [
    { eyebrow: "Our Story", title: "A New Way to Think About Business Communication.", paragraphs: ["Businesses send countless messages every day, but reaching customers is only one part of the picture. Understanding their responses and knowing what to do next can be just as important.", "That's what inspired Martellar: bringing everyday business messaging and practical AI capabilities together to make customer communication more useful."] },
    { eyebrow: "Our Mission", title: "Helping Businesses Get More from Every Message.", paragraphs: ["Our mission is to make it easier for businesses to reach the right audience, understand customer interest and make every response more useful."] },
    { eyebrow: "Our Approach", title: "Technology That Makes Communication More Useful.", paragraphs: ["We bring WhatsApp, SMS and Email together with AI capabilities that serve a clear purpose. From identifying interested prospects to preparing personalised email replies, we focus on making everyday communication easier to manage."] },
  ],
  offer: {
    eyebrow: "What We Offer",
    title: "Three Ways to Connect. Smarter Ways to Respond.",
    items: [
      { key: "whatsapp", title: "Bulk WhatsApp Messaging", text: "Reach customers on a channel they already use and identify potential leads through their responses." },
      { key: "sms", title: "Bulk SMS Messaging", text: "Get your message across and let AI help identify people who show interest in your offerings." },
      { key: "email", title: "Bulk Email Messaging", text: "Reach a wider audience while using AI to prepare personalised replies to customer enquiries based on your business information." },
    ],
  },
  vision: {
    eyebrow: "Our Vision",
    title: "Making Every Customer Connection Count.",
    text: "We want to make business communication more thoughtful, useful and effective. As businesses grow, we envision Martellar growing with them, helping them stay connected with customers without losing sight of the individual behind every message.",
  },
  finalCta: {
    title: "Let's Make Your Business Communication Better.",
    text: "Have questions or want to see what Martellar can do for your business? We'd love to hear from you.",
  },
};

// ---------------------------------------------------------------- Contact
export const contactPage = {
  h1: "Let's Talk About Better Business Communication.",
  intro:
    "See how you can use WhatsApp, SMS and Email with Martellar, and how its AI features help you understand customer replies and identify interested customers.",
  formTitle: "Let's Figure Out What Works Best for Your Business.",
  panels: [
    { title: "Explore Martellar", text: "See what Martellar offers and how you can use WhatsApp, SMS and Email to stay in touch with your customers." },
    { title: "Get Answers to Your Questions", text: "Not sure which plan to choose or want to know more about the features and message limits? Just ask. Our team will be happy to walk you through it." },
  ] as Titled[],
  finalCta: {
    title: "Have Questions? We'd Love to Hear from You.",
    text: "Whether you know what you're looking for or are still figuring things out, feel free to reach out. Tell us a little about your business, and we'll help you understand how Martellar can work for you.",
  },
};

// -------------------------------------------------------------------- FAQ
export const faqPage = {
  h1: "Got Questions About Martellar? Start Here.",
  intro:
    "It's natural to have a few questions before choosing a platform for your business. We've put together answers to help you understand what Martellar does, how its features work and whether it's the right fit for your needs.",
  faqs: [
    { q: "What is Martellar, and how can it help my business?", a: "Think of Martellar as one place to handle your business messaging. It brings WhatsApp, SMS and Email together, making it easier to reach customers and keep conversations going. Its AI features also help you spot interested customers from their replies and prepare relevant answers to email enquiries." },
    { q: "Which messaging services can I use with Martellar?", a: "You can use three messaging channels with Martellar: WhatsApp, SMS and Email. Whether you want to tell customers about a new offer, share a product update or send information about your business, you can choose the channel that works best for your message." },
    { q: "How does Martellar's AI feature work?", a: "Martellar uses AI to make customer communication easier. When someone replies to your WhatsApp or SMS campaign, AI helps understand their response and identify potential leads. For emails, it uses your business information to understand customer questions and prepare relevant replies." },
    { q: "Can I manage WhatsApp, SMS and email from one platform?", a: "Yes. Martellar lets you manage WhatsApp, SMS and email in one place. You don't need to switch between different platforms to communicate with your customers." },
    { q: "How does AI help me find interested customers?", a: "When someone replies to your WhatsApp or SMS campaign, Martellar's AI looks at what they've said to understand whether they're interested in what you're offering. If their reply shows buying interest, they're marked as a potential lead. This helps your team know which customers may be worth following up with." },
    { q: "Can Martellar's AI respond to customer emails?", a: "Yes, Martellar's AI can help with customer email enquiries. It looks at the customer's question and checks your business database to prepare a relevant response. So, if someone asks about a product's price, available colours or features, AI can use the information you've provided to help answer them." },
    { q: "What kind of businesses can use Martellar?", a: "Martellar can work for all kinds of businesses, whether you run an online store, a real estate business, an educational institute, a healthcare service, a restaurant or a travel company. If you regularly need to share updates, promote your services or connect with customers, Martellar's messaging services can help you do that." },
    { q: "How do I choose the right Martellar plan?", a: "It really comes down to how your business communicates. Think about how many customers you reach, how often you send messages and which channels you use most. You can then compare the plans, their message limits and features to find one that fits your needs and budget." },
    { q: "What if I need to send more messages than my plan includes?", a: "If you find yourself needing more messages than your plan allows, don't worry. Get in touch with the Martellar team to understand what options are available and whether any extra charges apply. They'll help you figure out the next step." },
    { q: "How do I get started with Martellar?", a: "Getting started is easy. Take a look at the available plans to see what suits your business, or speak with our team if you'd like some guidance. You can also book a demo to see Martellar in action and get a better idea of how its messaging services and AI features can help you." },
  ] as Faq[],
  finalCta: {
    title: "Didn't Find What You Were Looking For? We're Here to Help.",
    text: "Still have a question? Feel free to reach out. Tell us what you'd like to know, and our team will be happy to help you figure out if Martellar is right for your business.",
  },
};

// ------------------------------------------------------------------- Blog
export const blogPage = {
  h1: "Ideas, Tips and Insights to Help Your Business Communicate Better.",
  intro:
    "Explore helpful articles, practical tips and the latest insights on business messaging, customer engagement and AI. Find simple ways to improve how you connect with your customers.",
};

// ---------------------------------------------------------------- Privacy
// Placeholders in [brackets] are carried over from the source doc and still
// need real values from the business before launch.
export const privacyPage = {
  h1: "Privacy Policy",
  lastUpdated: "[Insert Date]",
  intro: [
    "At Martellar, we respect your privacy and understand that you want to know what happens to your information when you use our website or platform.",
    "Whether you're simply exploring our website, getting in touch with our team or using our messaging services, this Privacy Policy explains what information we collect, how we use it and how we look after it.",
    "We encourage you to take a few minutes to read through it.",
  ],
  sections: [
    {
      title: "What Information Do We Collect?",
      blocks: [
        { p: "The information we collect depends on how you interact with Martellar." },
        { h: "When You Contact Us", p: "If you fill out a form, request a demo or send us an enquiry, we may ask for details such as:", list: ["Your name", "Business name", "Email address", "Phone number", "Industry or business details", "Any other information you choose to share with us"] },
        { h: "When You Use Our Platform", p: "If you become a Martellar user, we may handle information needed to provide our services, including:", list: ["Your account and business details", "Customer contact information uploaded to the platform", "WhatsApp, SMS and Email campaign information", "Customer replies and enquiries", "Business information used by our AI features"] },
        { h: "When You Visit Our Website", p: "Like most websites, we may collect some basic technical information when you browse Martellar. This may include your IP address, browser type, device details and how you use different pages on our website." },
      ],
    },
    {
      title: "How Do We Use Your Information?",
      blocks: [
        { p: "We collect information to help us provide our services, respond to your needs and improve your experience with Martellar. Depending on how you use our website and platform, we may use your information to:", list: ["Get back to you when you submit an enquiry.", "Help you set up and manage your account.", "Provide our WhatsApp, SMS and Email messaging services.", "Help businesses manage customer replies and enquiries.", "Support our AI features, including lead identification and personalised email responses.", "Share important updates about our services.", "Understand how our website and platform are being used.", "Fix technical issues and improve our services.", "Meet our legal and regulatory responsibilities."] },
        { p: "We aim to use information only for relevant purposes and in accordance with applicable privacy laws." },
      ],
    },
    {
      title: "How Do Martellar's AI Features Use Information?",
      blocks: [
        { p: "AI is an important part of Martellar, and we want you to understand how it fits into our messaging services. Our AI features work differently for different messaging channels." },
        { h: "WhatsApp and SMS", p: "When someone replies to a business's WhatsApp or SMS campaign, AI looks at the response to understand whether the person may be interested in the product or service. If the reply shows interest, the contact can be marked as a potential lead." },
        { h: "Email", p: "When a customer replies to a business email with a question, AI checks the available information in the business's configured database to prepare a relevant response. For example, it can help answer questions about product prices, available colours or product features." },
        { p: "The information used for these features depends on what the business has provided and configured on the platform. Businesses are responsible for ensuring that they have the necessary permissions to use customer information in this way." },
      ],
    },
    {
      title: "Do We Share Your Information?",
      blocks: [
        { p: "We understand that your information should be handled carefully. We do not intend to share it without a valid reason. However, providing our services may sometimes require us to work with other companies or service providers. For example, information may be shared with:", list: ["Technology and Hosting Providers: To keep our website and platform running.", "Messaging Service Providers: To help deliver WhatsApp, SMS and Email messages.", "Technical Support Partners: To maintain, troubleshoot and improve our services.", "Business Customers: So businesses using Martellar can manage their customer communication and enquiries.", "Legal Authorities: If we are required to share information under applicable law or a valid legal request."] },
      ],
    },
    {
      title: "How Do We Keep Your Information Safe?",
      blocks: [
        { p: "We know that businesses trust us with information that matters to them and their customers. That's why protecting that information is important." },
        { p: "We aim to use appropriate security measures to protect information from unauthorised access, misuse, loss or disclosure. Access should be limited to people and service providers who need the information to perform their work." },
        { p: "However, no online platform or method of sharing information over the internet is completely risk-free. While we take steps to protect your information, we cannot promise absolute security." },
      ],
    },
    {
      title: "How Long Do We Keep Your Information?",
      blocks: [
        { p: "We don't need to keep every piece of information forever." },
        { p: "We retain information for as long as it is needed to provide our services, fulfil the purpose for which it was collected or meet applicable legal and business requirements." },
        { p: "How long we keep it may depend on the type of information and how it is being used. Once it is no longer needed, we handle it according to our data retention and deletion practices." },
      ],
    },
    {
      title: "Does Martellar Use Cookies?",
      blocks: [
        { p: "Yes, our website may use cookies and similar technologies to make your browsing experience smoother and understand how visitors use our website." },
        { p: "Cookies are small files saved on your device when you visit a website. They can help remember certain preferences and give us an idea of which pages visitors find useful." },
        { p: "You can manage or turn off cookies through your browser settings. Keep in mind that some parts of the website may not work as expected if certain cookies are disabled." },
      ],
    },
    {
      title: "What Choices Do You Have About Your Information?",
      blocks: [
        { p: "We believe you should have a say in how your personal information is used. Depending on applicable privacy laws, you may have the right to:", list: ["Find out what personal information we hold about you.", "Ask us to correct information that is inaccurate or incomplete.", "Request deletion of your personal information where applicable.", "Withdraw your consent when information is being used based on your consent.", "Raise concerns about how your information is being handled.", "Ask questions about your privacy and data."] },
        { p: "If you'd like to make a request, simply get in touch with us using the contact details below. We may ask you to verify your identity before processing your request." },
      ],
    },
    {
      title: "What About Links to Other Websites?",
      blocks: [
        { p: "You may come across links to other websites while browsing Martellar." },
        { p: "Once you visit another website, its own privacy policy and practices will apply. We recommend checking those details before sharing any personal information." },
        { p: "Martellar does not control the privacy practices of websites operated by other companies." },
      ],
    },
    {
      title: "Does Martellar Collect Children's Information?",
      blocks: [
        { p: "Martellar is designed for businesses and is not intended for children to use independently." },
        { p: "We do not knowingly seek to collect children's personal information through our website. If you believe a child has shared personal information with us inappropriately, please contact our team so we can look into it." },
      ],
    },
    {
      title: "Can This Privacy Policy Change?",
      blocks: [
        { p: "As Martellar grows and our services develop, there may be times when we need to update this Privacy Policy." },
        { p: "If we make changes, we'll update the date mentioned at the top of this page. We recommend checking this page from time to time so you can stay informed about how we handle your information." },
      ],
    },
    {
      title: "Have a Question About Your Privacy?",
      blocks: [
        { p: "If something in this policy isn't clear or you'd like to know more about how we handle your information, please get in touch. Our team will be happy to help." },
      ],
    },
  ],
  contact: [
    ["Company", "Martellar"],
    ["Email", "[Insert Official Privacy Email Address]"],
    ["Website", "[Insert Website URL]"],
    ["Registered Address", "[Insert Registered Business Address]"],
  ] as [string, string][],
};

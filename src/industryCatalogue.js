// Initial catalogue additions; existing published snapshots may omit these fields.
export const industryPackages=[
  {
    "slug": "restaurant-ordering",
    "name": "Restaurant & mess websites",
    "price": "9,999",
    "desc": "Your own branded menu and direct ordering channel for restaurants, hotels, messes and cloud kitchens.",
    "items": [
      "Digital menu and food categories",
      "Cart and delivery / takeaway requests",
      "Direct order enquiry setup",
      "Menu and price management scope",
      "Mobile design and launch support"
    ]
  },
  {
    "slug": "ecommerce",
    "name": "Product catalogue & e-commerce",
    "price": "9,999",
    "desc": "Showcase products and receive direct retail and wholesale enquiries for your brand.",
    "items": [
      "Product catalogue and search",
      "Product enquiry cart",
      "Retail and bulk enquiry flows",
      "Product and price management scope",
      "Mobile design and launch support"
    ]
  },
  {
    "slug": "local-business",
    "name": "Local business websites",
    "price": "2,999",
    "desc": "A professional online presence for local shops, salons, gyms and service providers.",
    "items": [
      "Responsive business website",
      "Services and contact sections",
      "Click-to-call and directions",
      "Basic SEO setup"
    ]
  }
];
export const liveDemos=[
  {
    "slug": "sri-ramachandra-mess",
    "name": "Sri Ramachandra Mess",
    "category": "Restaurants",
    "text": "A direct food-ordering website concept featuring a digital menu, cart, and delivery or takeaway checkout.",
    "url": "https://orange-pine-ae65.adwebtechsolutions.workers.dev/",
    "image": "",
    "alt": "Sri Ramachandra Mess food ordering demo"
  },
  {
    "slug": "omi-cleaners",
    "name": "Omi Cleaners",
    "category": "E-commerce",
    "text": "A cleaning products catalogue concept featuring product search, enquiry cart and bulk supply enquiries.",
    "url": "https://omi-cleaners-demo.adwebtechsolutions.workers.dev/",
    "image": "",
    "alt": "Omi Cleaners product catalogue demo"
  }
];
export function withIndustryDefaults(content){
 return {...content,industryPackages:content.industryPackages??industryPackages,liveDemos:content.liveDemos??liveDemos};
}
export function safeDemoUrl(value){
 try{const u=new URL(value);return u.protocol==='https:'&&u.hostname&&!u.username&&!u.password?u.href:null;}catch{return null;}
}

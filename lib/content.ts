export const asset=(path:string)=>(process.env.NEXT_PUBLIC_BASE_PATH||"")+path;
export const chapters=[
 {id:"canvas",nav:"Canvas",title:"The Blank Canvas",left:"Every great idea begins as a quiet white page. No shape, no sound. Just a question: how to bring it to life?",right:"Meet Vishwajeet Gawarguru. 5 years of crafting experiences that move.",cue:"Scroll to walk"},
 {id:"engine",nav:"Engine",title:"The Creation Engine",left:"Five years refining the craft. Where logic meets creativity to turn words into working architecture.",right:"From custom WordPress themes to high-performance web apps.",cue:"Continue scrolling"},
 {id:"worlds",nav:"Worlds",title:"Worlds Brought to Life",left:"15+ live deployments. From London's bespoke commercial ecosystems to AI-powered CRM systems.",right:"Websites that aren't just seen: they are experienced.",cue:"Keep scrolling"},
 {id:"next",nav:"Next",title:"The Next Chapter",left:"This story was mine, but the next chapter is yours. Ready to bring your idea to life?",right:"Initiate transmission. Let's build something extraordinary.",cue:"Back to top"},
] as const;
export const stack=[
 {name:"WordPress & WooCommerce",detail:"Custom themes, commerce and maintainable content workflows."},
 {name:"React / Next.js",detail:"Component-based interactive experiences and responsive interfaces."},
 {name:"Node.js / PHP",detail:"API integration, server-side development and reliable application logic."},
 {name:"JavaScript",detail:"Interactive browser experiences and modern application development."},
 {name:"GSAP / WebGL",detail:"Motion choreography, immersive 3D experiences and scroll-driven stories."},
 {name:"Speed optimization",detail:"Asset budgets, sensible loading, reduced motion and responsive performance."}
];
export const projects=[
 {name:"Fabiia London",type:"Bespoke architecture & furniture multi-site",role:"WordPress / WooCommerce development",description:"An editorial commerce experience for architecture and furniture. Work includes theme customization, responsive pages and maintainable catalogues.",tech:["WordPress","WooCommerce","PHP","CSS"],metric:"B2B / commerce"},
 {name:"LeadPilot AI",type:"Intelligent CRM dashboard",role:"Interactive dashboard concept",description:"A CRM interface concept designed around lead visibility, clear reporting and a practical workflow for teams.",tech:["React","JavaScript","UI"],metric:"CRM interface"},
 {name:"ShopGulab",type:"D2C e-commerce platform",role:"Commerce interface",description:"An e-commerce showcase focused on product discovery, responsive layouts and a smooth storefront experience.",tech:["React","Commerce","Responsive UI"],metric:"D2C storefront"},
 {name:"Movieverse",type:"Streaming web interface",role:"Media discovery interface",description:"A streaming interface concept built around browsing titles and presenting media in a cinematic, responsive layout.",tech:["React","JavaScript","UI"],metric:"Media experience"}
];
export const CONTACT={email:"hello@vishwajeet.guru",whatsapp:process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g,"")||"",github:"https://github.com/vishwajeetguru",instagram:"https://www.instagram.com/vishwa__guru/"};

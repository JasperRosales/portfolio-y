type WorkItem = {
  title: string
  category: string
  imageUrl: string
  summary: string
  link?: string
}

type WorksData = {
  title: string
  subtitle: string
  categories: string[]
  items: WorkItem[]
}

export const worksData: WorksData = {
  title: "Selected Works",
  subtitle: "Project previews",
  categories: ["Poster", "Logo", "Products", "Websites"],
  items: [
    {
      title: "CICS Christmas Poster",
      category: "Poster",
      imageUrl: "cics_xmas.png",
      summary:
        "Holiday campaign visuals created for the CICS Christmas celebration, featuring festive branding, promotional layouts, and social-ready graphics.",
    },
    {
      title: "Enrollment Announcement Poster",
      category: "Poster",
      imageUrl: "enrolling.png",
      summary:
        "Digital announcement materials designed for enrollment season, focused on clear communication, engaging typography, and accessible visual hierarchy.",
    },
    {
      title: "Foundation Day Teaser Visual",
      category: "Poster",
      imageUrl: "fa_teaser.png",
      summary:
        "Teaser campaign asset developed for the Foundation Day celebration, building anticipation through bold composition and event-focused storytelling.",
    },
    {
      title: "Finding Freshmen Social Campaign",
      category: "Poster",
      imageUrl: "finding_fresh.png",
      summary:
        "Creative social media visual designed for the 'Finding Fresh' campaign, combining modern layouts with vibrant promotional aesthetics.",
    },
    {
      title: "Foundation Day Event Campaign",
      category: "Poster",
      imageUrl: "fayt.png",
      summary:
        "Promotional campaign material created for the Foundation Day event, tailored for multi-platform engagement and event awareness.",
    },
    {
      title: "Foundation Day Main Visual",
      category: "Poster",
      imageUrl: "fa_main.png",
      summary:
        "Primary campaign artwork for the Foundation Day celebration, featuring polished branding elements and high-impact event presentation.",
    },
    {
      title: "Announcement Visual Poster",
      category: "Poster",
      imageUrl: "announcement.png",
      summary:
        "General announcement material designed for digital publication, featuring clear messaging, organized layouts, and adaptable branding for various events and updates.",
    },
    {
      title: "Baptism Invitation Pubmat",
      category: "Poster",
      imageUrl: "Invitation.png",
      summary:
        "Elegant publication material created for a baptism celebration, featuring soft visual elements, welcoming typography, and a clean commemorative layout.",
    },
    {
      title: "Parish Church of Balayan Logo",
      category: "Logo",
      imageUrl: "logo-parish.png",
      summary:
        "A logo design created for the Parish Church of Balayan, incorporating traditional religious symbolism with a modern design approach to represent the church's identity and heritage.",
    },
    {
      title: "Mr. and Ms. BatStateU TNEU Balayan 2026 Logo",
      category: "Logo",
      imageUrl: "mm-logo.png",
      summary:
        "A logo design created for the Mr. and Ms. BatStateU TNEU Balayan 2026 event, featuring a contemporary and dynamic design that captures the spirit of the pageant while incorporating elements that represent the university and its community.",
    },
    {
      title: "Event Publication Material",
      category: "Poster",
      imageUrl: "event-pubmat.png",
      summary:
        "Event publication material designed for a variety of occasions, featuring versatile layouts, cohesive branding elements, and visually engaging compositions to effectively communicate event details and promote attendance.",
    },
    {
      title: "Banana Valley Logo",
      category: "Logo",
      imageUrl: "banana-valley.png",
      summary:
        "A logo design created for the Banana Valley event, featuring a vibrant and engaging design that captures the essence of the location while representing the community.",
    },
    {
      title: "Bana Sip",
      category: "Products",
      imageUrl: "bana-sip.png",
      summary:
        "A Poster for the Bana Sip product, featuring the price and the vibes of the product, which is a refreshing drink made from bananas, designed to attract customers with its vibrant colors and appealing layout.",
    },
    {
      title: "Smartwardrobe Website",
      category: "Websites",
      imageUrl: "sw_preview.png",
      link: "https://smart-wardrobe-asper.vercel.app/",
      summary:
        "A modern website design for the Smartwardrobe brand, featuring a clean and intuitive user interface that enhances the shopping experience and showcases the product range effectively.",
    },
  ],
}

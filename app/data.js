// Central parish information — edit here to update the whole site.

export const parish = {
  name: "Holy Family Parish",
  location: "Kamias",
  fullName: "Holy Family Parish – Kamias",
  tagline: "A Roman Catholic Community",
  address: "K-7 corner K-I Streets, Barangay West Kamias, Quezon City, Philippines 1102",
  email: "holyfamilyparishkamias@gmail.com",
  phones: [
    { label: "(02) 8929-5280", href: "tel:+63289295280" },
    { label: "0994-410-8663", href: "tel:+639944108663" },
  ],
  officeHours: "Tuesday to Sunday, 8:00 AM to 12:00 NN and 2:00 PM to 6:00 PM. Closed on Mondays.",
  facebook: "https://www.facebook.com/hfpkamias",
  facebookLabel: "Holy Family Parish – Kamias",
};

export const sundayMass = [
  { time: "6:00 AM", note: "Tagalog Mass" },
  { time: "8:00 AM", note: "English Mass" },
  { time: "10:00 AM", note: "English Mass" },
  { time: "3:00 PM", note: "Children's Mass" },
  { time: "4:00 PM", note: "Tagalog Mass" },
  { time: "6:00 PM", note: "English Mass" },
  { time: "7:15 PM", note: "English Mass" },
];

export const weekdayMass = {
  days: "Monday to Friday",
  times: ["6:30 AM", "6:30 PM"],
};

export const saturdayMass = {
  days: "Saturday",
  times: ["6:30 AM", "6:00 PM"],
};

// Horizontally scrolling parish gallery.
export const galleryPhotos = [
  { caption: "The Holy Sacrifice of the Mass", image: "/assets/parish/altar-mass.jpg" },
  { caption: "Gathered for Sunday Mass", image: "/assets/parish/sunday-mass.jpg" },
  { caption: "Proclaiming the Word", image: "/assets/parish/lector.jpg" },
  { caption: "Breaking open the Gospel", image: "/assets/parish/homily.jpg" },
  { caption: "The Consecration", image: "/assets/parish/consecration.jpg" },
  { caption: "Receiving Holy Communion", image: "/assets/parish/holy-communion.jpg" },
  { caption: "Our parish rondalla", image: "/assets/parish/rondalla.jpg" },
  { caption: "One family in prayer", image: "/assets/parish/congregation.jpg" },
  { caption: "Fellowship after Mass", image: "/assets/parish/parish-lunch.jpg" },
  { caption: "Celebrating together", image: "/assets/parish/parish-celebration.jpg" },
  { caption: "Volunteers at work", image: "/assets/parish/volunteers.jpg" },
  { caption: "In humble adoration", image: "/assets/parish/priest-kneeling.jpg" },
];

// The seven sacraments. Baptism and Confession are flagged `main: true` and are
// featured on the /sacraments page. Some link to their own detail pages.
export const sevenSacraments = [
  {
    title: "Baptism",
    main: true,
    icon: "water",
    schedule: "Every Sunday at 11:30 AM",
    detail:
      "The gateway to life in the Spirit. Through water and the Holy Spirit we are freed from sin and reborn as children of God.",
    href: "/baptism",
  },
  {
    title: "Confession",
    main: true,
    icon: "dove",
    schedule: "Everyday, after the Mass",
    detail:
      "Also called Penance or Reconciliation. Encounter God's mercy and forgiveness — simply approach the priest after any Mass.",
  },
  {
    title: "Holy Eucharist",
    icon: "eucharist",
    detail:
      "The source and summit of our faith — the true Body and Blood of Christ, received at every Mass.",
  },
  {
    title: "Confirmation",
    icon: "flame",
    detail:
      "Sealed with the gift of the Holy Spirit, we are strengthened to live out and bear witness to our faith.",
  },
  {
    title: "Anointing of the Sick",
    icon: "anointing",
    detail:
      "Healing, grace, and comfort for the sick and the elderly. Please contact the parish office to arrange a visit.",
  },
  {
    title: "Holy Orders",
    icon: "book",
    detail:
      "Men are ordained as deacons, priests, and bishops to serve the Church and shepherd the People of God.",
  },
  {
    title: "Matrimony",
    icon: "rings",
    detail:
      "A man and a woman are united in a sacred, lifelong covenant of love before God.",
    href: "/weddings",
  },
];

export const officeServices = [
  {
    title: "Mass Intentions",
    detail:
      "Request a Mass to be offered for the living, the departed, or in thanksgiving. Names and intentions are submitted at the parish office.",
    icon: "candle",
  },
  {
    title: "Mass Cards",
    detail:
      "Mass cards for your departed loved ones and special occasions, prepared and signed by the parish office.",
    icon: "card",
  },
  {
    title: "Certificates",
    detail:
      "Request copies of Baptismal, Confirmation, Marriage, and other parish certificates for sacramental or legal needs.",
    icon: "certificate",
  },
  {
    title: "Weddings",
    detail:
      "Reserve your date and begin the requirements for your church wedding. The office will guide you through every step.",
    icon: "rings",
    href: "/weddings",
  },
  {
    title: "Room Reservation",
    detail:
      "Reserve parish facilities and function rooms for meetings, formations, and parish-related gatherings.",
    icon: "door",
  },
];

// Parish announcements, newest or most urgent first. Optional fields:
// `schedule` (list of times) and `image` (a picture in public/assets).
export const announcements = [
  {
    title: "Feast of the Holy Family",
    date: "Sunday, December 27, 2026",
    category: "Mass Schedule",
    excerpt: "Join us as we celebrate the feast of our parish's namesake.",
    schedule: ["6:00 AM", "8:00 AM", "10:00 AM", "3:00 PM", "4:00 PM", "6:00 PM", "7:15 PM"],
  },
  {
    title: "New Year's Eve Mass",
    date: "Thursday, December 31, 2026",
    category: "Mass Schedule",
    excerpt:
      "Vigil of the Solemnity of Mary, Mother of God. Dress code: aqua blue.",
    schedule: ["8:00 PM"],
  },
  {
    title: "New Year's Day Masses",
    date: "Friday, January 1, 2027",
    category: "Mass Schedule",
    excerpt:
      "Solemnity of Mary, Mother of God. There is no 6:00 AM Mass and no 7:15 PM Mass on this day.",
    schedule: ["8:00 AM", "10:00 AM", "4:00 PM", "6:00 PM"],
  },
  {
    title: "Dream Cycle: 46th Parish Fiesta Raffle",
    date: "Friday, February 5, 2027, 7:00 PM",
    category: "Fiesta",
    excerpt:
      "The grand raffle draw for our 46th Parish Fiesta. Proceeds will help buy a utility vehicle for the parish.",
  },
  {
    title: "Handog sa 'Yo: Annual Christmas Gift-Giving",
    date: "December 5, 2026",
    category: "Parish News",
    excerpt:
      "Our parish community gathered for the annual Christmas gift-giving.",
    image: "/assets/parish/gift-giving.jpg",
  },
];

export const suggestionCategories = [
  "General Suggestion",
  "Liturgy & Worship",
  "Facilities & Maintenance",
  "Events & Activities",
  "Ministries & Volunteering",
  "Other",
];

// Parish ministries — teaser on the home page, full list at /ministries.
// Items without an `image` show the parish logo instead.
export const ministries = [
  {
    name: "Social Communications Ministry",
    image: "/assets/parish/social-communications.jpg",
    blurb:
      "Proclaim the Gospel in the digital age. Take photos, run our online pages, and design materials that bring the parish closer to the community. Perfect for creatives, writers, and the tech-savvy.",
  },
  {
    name: "Worship Ministry",
    image: "/assets/parish/consecration.jpg",
    blurb:
      "Help prepare reverent and meaningful liturgies. Assist in coordinating the celebration of the Mass and the sacraments so the whole community can worship as one.",
  },
  {
    name: "Music Ministry",
    image: "/assets/parish/rondalla.jpg",
    blurb:
      "Lift hearts to God through song. Singers and instrumentalists are warmly invited to lead the congregation in praise during Masses and parish celebrations.",
  },
  {
    name: "Ministry of Altar Server",
    image: "/assets/parish/altar-servers.jpg",
    blurb:
      "Serve at the altar of the Lord. Young people are invited to assist the priest during Mass — a beautiful way to grow closer to Christ through humble service.",
  },
  {
    name: "Eucharistic Minister of the Holy Communion",
    image: "/assets/parish/holy-communion.jpg",
    blurb:
      "Bring the Body of Christ to the faithful, including the sick and homebound. A profound calling for those who wish to serve at the Lord's table.",
  },
  {
    name: "Mother Butlers Guild",
    blurb:
      "A fellowship of women devoted to the care of the church and to works of charity. Join a community of faith, service, and lasting friendship.",
  },
  {
    name: "Greeters and Collectors Ministry",
    image: "/assets/parish/warm-welcome.jpg",
    blurb:
      "Be the welcoming face of our parish. Greet parishioners with a warm smile, help them feel at home, and assist during the offertory at Mass.",
  },
  {
    name: "Lectors and Commentators Ministry",
    image: "/assets/parish/lector.jpg",
    blurb:
      "Proclaim the Word of God. If you are comfortable reading before the assembly, share the Scriptures and guide the congregation through the celebration of the Mass.",
  },
  {
    name: "Parish Youth Ministry",
    image: "/assets/parish/young-musicians.jpg",
    blurb:
      "Calling all young people! Grow in faith, build lasting friendships, and serve the community through fellowship, formation, and fun parish activities.",
  },
  {
    name: "Social Service Ministry",
    image: "/assets/parish/volunteers.jpg",
    blurb:
      "Be the hands of Christ to those in need. Reach out to the poor and marginalized through outreach, relief drives, and works of mercy in our community.",
  },
  {
    name: "Migrants Ministry",
    blurb:
      "Welcome the stranger. Accompany and support migrants and those far from home, helping them find belonging within our parish family.",
  },
  {
    name: "Formation Ministry",
    image: "/assets/parish/preaching.jpg",
    blurb:
      "Deepen your faith and help others do the same. Assist in catechesis, seminars, and faith formation for parishioners of every age.",
  },
];

// Detail pages reached by clicking the Baptism and Weddings cards.
export const baptismInfo = {
  title: "Sacrament of Baptism",
  eyebrow: "Welcomed Into God's Family",
  image: "/assets/inside_church.jpg",
  intro:
    "Through Baptism we are cleansed of original sin and reborn as children of God and members of His Church. Holy Family Parish warmly welcomes you and your child to this first and foundational sacrament.",
  schedule:
    "Common baptism is every Sunday at 11:30 AM. Solo baptism is Tuesday to Saturday, 9:00 AM to 11:00 AM. Please register at the parish office at least one week before the baptism.",
  requirements: [
    "Photocopy of the registered birth certificate",
    "Photocopy of the parents' marriage certificate",
    "Certificate of Permission, if you are not a parishioner of Holy Family Parish",
    "Certificate of No Record of Baptism from three churches, if the child is 2 years old or above",
    "Photocopy of the baptismal certificate of the primary sponsors",
  ],
  reminders: [
    "Principal sponsors (ninong and ninang) must be Catholic.",
    "Register at least one week before the date of baptism.",
    "Please come on time. Latecomers will not be accommodated.",
  ],
  fees: [
    {
      label: "Common baptism",
      price: "₱500",
      note: "One pair of principal sponsors, with 2 candles. ₱50 for each additional sponsor.",
    },
    {
      label: "Solo baptism",
      price: "₱2,500",
      note: "Up to 10 pairs of sponsors, with 10 candles.",
    },
  ],
};

export const weddingInfo = {
  title: "Church Weddings",
  eyebrow: "United as One in Christ",
  image: "/assets/parish/main-altar.jpg",
  intro:
    "Holy Matrimony is a sacred covenant in which a man and a woman are united before God. We are honored to journey with you as you prepare for this holy and joyful celebration.",
  schedule:
    "Wedding dates are reserved through the parish office. We recommend booking several months in advance to allow time for the requirements and marriage preparation. Weddings are celebrated at 10:00 AM, 2:00 PM, and 3:00 PM (Tuesday to Saturday).",
  requirements: [
    "PSA Birth Certificate of the groom and bride (newly issued)",
    "CENOMAR (Certificate of No Marriage Record) for both parties",
    "Marriage License from your local civil registrar",
    "Newly issued Baptismal Certificate of both, annotated “for marriage purposes”",
    "Newly issued Confirmation Certificate of both, annotated “for marriage purposes”",
    "List of sponsors and an invitation card",
  ],
  reminders: [
    "After the initial requirements are submitted, the Marriage Banns & Permission, Pre-Cana Seminar, and Canonical Interview will follow.",
    "Parish office hours: Tuesday to Sunday, 8:00 AM – 12:00 NN and 2:00 PM – 6:00 PM (closed Mondays).",
    "Requirements may vary if either party was previously married or belongs to another parish or rite.",
  ],
  fees: [
    {
      label: "Package A",
      price: "₱25,000",
      note: "Aircon and electricity, church donation, carpet, soloist, full flowers (altar and aisle), white dove, and priest stipend.",
    },
    {
      label: "Package B",
      price: "₱20,000",
      note: "Same as Package A, but with big fans instead of aircon.",
    },
    {
      label: "Package C",
      price: "₱7,000",
      note: "Big fans and electricity, church donation, and priest stipend.",
    },
    {
      label: "Optional floral arch",
      price: "₱2,500",
      note: "Added to any package.",
    },
  ],
};

// The three "pillar" cards in the About section link to these pages.
export const pillars = [
  {
    slug: "faith",
    title: "Faith",
    card: "Rooted in the Eucharist and the teachings of the Catholic Church.",
    eyebrow: "Rooted in Christ",
    intro:
      "At Holy Family Parish, faith is the foundation of everything we do. We are a community rooted in the Eucharist, nourished by the Word of God, and guided by the teachings of the Catholic Church.",
    sections: [
      {
        heading: "The Holy Eucharist",
        image: "/assets/faith1.jpg",
        text: "The Mass is the source and summit of our Christian life. Each celebration draws us closer to Christ, truly present in the Eucharist, and unites us as one body in Him.",
      },
      {
        heading: "A Life of Prayer",
        image: "/assets/parish/prayer-pews.jpg",
        text: "Through personal and communal prayer, devotions, and Eucharistic adoration, we encounter the living God and grow in our relationship with Him.",
      },
      {
        heading: "Handing On the Faith",
        image: "/assets/faith2.jpg",
        text: "We pass on the faith to the next generation through catechism, formation, and the witness of a community that strives to live the Gospel each day.",
      },
    ],
  },
  {
    slug: "family",
    title: "Family",
    card: "A welcoming community that journeys together in every season of life.",
    eyebrow: "A Home for All",
    intro:
      "We are the Holy Family Parish — a home where every person belongs. Inspired by the Holy Family of Jesus, Mary, and Joseph, we journey together through every season of life.",
    sections: [
      {
        heading: "A Welcoming Community",
        image: "/assets/parish/warm-welcome.jpg",
        text: "Whether you have worshipped here for decades or are visiting for the first time, you are family. All are welcome at the Lord's table.",
      },
      {
        heading: "Journeying Together",
        image: "/assets/parish/fellowship-table.jpg",
        text: "From baptisms to weddings, in joys and in sorrows, we walk beside one another — celebrating life's milestones and supporting each other in times of need.",
      },
      {
        heading: "Growing in Fellowship",
        image: "/assets/parish/young-musicians.jpg",
        text: "Our many ministries and parish events bring people together, building lasting friendships rooted in faith and shared service.",
      },
    ],
  },
  {
    slug: "service",
    title: "Service",
    card: "Reaching out in charity to our neighbors and those in need.",
    eyebrow: "Love in Action",
    intro:
      "Faith without works is dead. As followers of Christ, we reach out in love to our neighbors — especially the poor, the hungry, and those most in need.",
    sections: [
      {
        heading: "Feeding the Hungry",
        image: "/assets/parish/sharing-food.jpg",
        text: "Our parish regularly goes out to feed the hungry and share what we have with those who have little. In serving them, we serve Christ Himself.",
      },
      {
        heading: "Caring for the Least",
        image: "/assets/parish/serving-meals.jpg",
        text: "Through relief drives, medical missions, and outreach to the marginalized, we extend the compassion of God to the most vulnerable in our community.",
      },
      {
        heading: "A Call to Serve",
        image: "/assets/parish/volunteers.jpg",
        text: "Every parishioner is invited to take part in our works of mercy. Together, we become the hands and feet of Christ in the world.",
      },
    ],
  },
];

// Sponsors thanked on the /sponsors page. To add another sponsor, copy one
// { ... } block, edit it, and put its picture in public/assets/sponsors.
export const sponsors = [
  {
    name: "Ferdimar Enterprise",
    gift: "Donated the printing of 15,000 tickets for our parish fundraiser, Dream Cycle.",
    message:
      "Every time our parish holds a fundraiser, Ferdimar Enterprise donates the printing. Thank you for your faithful and generous support!",
    fundraiser: {
      title: "Dream Cycle",
      details: [
        { label: "Event", value: "46th Parish Fiesta Raffle" },
        { label: "Grand raffle draw", value: "February 5, 2027, 7:00 PM" },
        { label: "Grand prize", value: "Yamaha NMax V3" },
        { label: "2nd prize", value: "NWow EMC Golf" },
        { label: "Consolation prizes", value: "10 winners of ₱5,000" },
        {
          label: "Where the donations go",
          value: "To help buy a utility vehicle for the parish",
        },
      ],
    },
    image: {
      src: "/assets/sponsors/dream-cycle.jpg",
      width: 1066,
      height: 1600,
      alt: "Dream Cycle raffle poster showing the grand prize motorcycle and the second prize electric vehicle",
    },
  },
];

// `quick: true` also shows the link directly in the header on wide screens.
export const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Mass Schedule", href: "/#mass", quick: true },
  { label: "Sacraments", href: "/#sacraments", quick: true },
  { label: "Parish Office", href: "/#office", quick: true },
  { label: "Visit Us", href: "/#visit", quick: true },
  { label: "Ministries", href: "/ministries" },
  { label: "Suggestions", href: "/#suggestions" },
  { label: "Announcements", href: "/announcements" },
  { label: "Our Sponsors", href: "/sponsors", quick: true },
];

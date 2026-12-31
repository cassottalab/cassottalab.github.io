/* News from the lab. This is the only file to edit: news.html lists every item
   here, and the slideshow on the home page shows the five latest.

   To add an item, copy one { ... } block, change it, and save. The order does
   not matter: the pages sort by date.

   Fields
     date  : "2026-12-18", or "2026-12" when only the month matters
     id    : a short name that gives the item its own address, for sharing:
             "welcome_gaia_and_julia" makes news.html#welcome_gaia_and_julia.
             The title then links there.
             No spaces; do not change it once the link is shared (optional)
     end   : last day of an event that runs over several days (optional)
     label : "Paper", "People", "Event", "Funding" or "Message"
     title : the headline
     text  : one to three sentences (optional). For several paragraphs, write a
             list: ["First paragraph.", "Second paragraph."]
     short : a shorter text for the slideshow, when text is long (optional)
     link  : a web address, or a page of this site such as "people.html" (optional).
             Web addresses open in a new tab.
     linkText : what the link says; "Read more" when left out (optional)
     photo : a file in images/, such as "images/retreat.jpg" (optional).
             Landscape works best: the slideshow crops to a wide frame.
     portrait : instead of photo, a picture of one person, such as
             "images/thomas-guinebretiere.jpg". Shown as a small square, the
             way the People page does it, so a modest file still looks sharp.
     people : instead of photo or portrait, two people side by side with their
             names below: [{ name: "...", portrait: "images/..." }, { ... }]
     slideshow : false keeps an item off the home page; it still appears on
             news.html (optional)
     alt   : what the picture shows, for people who cannot see it

   What the pages do by themselves
     - An "Event" dated in the future is marked "Upcoming" and comes first, the
       soonest first. It joins the ordinary news once its day has passed. An
       item with only a month counts as past from the start of that month.
       Items with any other label are never marked "Upcoming".
     - The slideshow disappears from the home page when nothing is upcoming and
       the newest item is more than a year old, so the home page never
       advertises stale news. news.html keeps everything. */
window.NEWS = [
  {
    id: "welcome_gaia_and_julia",
    date: "2027-01",
    label: "People",
    title: "Welcome to Gaia Fortunato and Julia Hoffmann!",
    text: [
      "We start 2027 with two new lab members, and we are delighted to welcome Gaia Fortunato and Julia Hoffmann to the lab.",
      "Gaia Fortunato joins us for a research internship, supported by fellowships from Erasmus+ and the C.M. Lerici Foundation. Gaia comes from Sapienza University of Rome and the Istituto Superiore di Sanità, and her research project aims to develop novel ways of engineering human T cells.",
      "Julia Hoffmann joins us as a bachelor student in Molecular Bioinformatics and Biomedicine from the University of Skövde, Sweden, and her thesis projects focus on dissecting human immune repertoires and functionally validating antigen-specific T cells."
    ],
    short: "Gaia joins us from Sapienza University of Rome for a research internship, supported by fellowships from Erasmus+ and the C.M. Lerici Foundation, to develop novel ways of engineering human T cells. Julia joins us as a bachelor student from the University of Skövde for her thesis projects aimed at dissecting human immune repertoires and validating antigen-specific T cells.",
    link: "people.html",
    linkText: "Meet the team",
    people: [
      { name: "Gaia Fortunato", portrait: "images/gaia-fortunato-headshot.jpg" },
      { name: "Julia Hoffmann", portrait: "images/julia-hoffmann-headshot.jpg" }
    ]
  },
  {
    date: "2026-12-18",
    label: "Message",
    title: "Merry Christmas and Happy New Year from the Cassotta Lab! 🎄",
    text: "As the lab approaches its first anniversary, a heartfelt thank you to our mentors, our team and former interns, our clinical partners and collaborators, and to the Swedish taxpayers and philanthropists who make our research possible. We are only at the beginning!",
    link: "https://www.linkedin.com/pulse/merry-christmas-happy-new-year-from-cassotta-lab-antonino-cassotta-19ppf/",
    linkText: "Read the full message on LinkedIn",
    photo: "images/lab-christmas-2026.jpg",
    alt: "Four members of the Cassotta Lab smiling at the camera across a restaurant table, with dessert in front of them."
  },
  {
    date: "2026-09-01",
    label: "People",
    title: "Jacopo Polvere joins the lab",
    text: "Jacopo joins us as a postdoctoral researcher, with a PhD in medical biotechnologies from the University of Siena and a background in human B and T cell responses to vaccination and infection.",
    link: "people.html",
    linkText: "Meet the team",
    portrait: "images/jacopo-polvere.jpg",
    alt: "Jacopo Polvere"
  },
  {
    date: "2026-09",
    label: "People",
    title: "Antonia Kagermeier visits from the University of Bonn",
    text: "Antonia, a master's student in immunobiology, spent September and October with us on an Erasmus+ research internship.",
  },
  {
    date: "2026-07-01",
    label: "People",
    title: "Baohui Zhu joins the lab as a visiting postdoc",
    text: "Baohui, a postdoctoral researcher in Petter Brodin's group at Karolinska Institutet, joins us as part of an ongoing research collaboration between our labs.",
    link: "people.html",
    linkText: "Meet the team",
    portrait: "images/baohui-zhu.jpg",
    alt: "Baohui Zhu"
  },
  {
    date: "2026-07-01",
    label: "Funding",
    title: "Our Swedish Research Council project on myeloma-reactive T cells begins",
    text: "Over six years we will map myeloma-reactive T cells to develop novel adoptive cell therapies for multiple myeloma.",
    link: "funding.html",
    linkText: "About the project",
    slideshow: false
  },
  {
    date: "2026-06-01",
    label: "People",
    title: "Thomas Guinebretière joins the lab",
    text: "Thomas joins us as a postdoctoral researcher, with a PhD in immunology from Nantes University and a background in autoreactive T cells in autoimmune liver disease.",
    link: "people.html",
    linkText: "Meet the team",
    portrait: "images/thomas-guinebretiere.jpg",
    alt: "Thomas Guinebretière"
  },
  {
    date: "2026-06",
    label: "People",
    title: "Lidia Revuelta Trallero visits from the University of Zaragoza",
    text: "Lidia, an undergraduate in biotechnology, spent the summer with us on an Erasmus+ traineeship.",
    portrait: "images/lidia-revuelta-trallero-large.jpg",
    alt: "Lidia Revuelta Trallero"
  },
  {
    date: "2026-03-01",
    label: "Funding",
    title: "Our Swedish Society for Medical Research project begins",
    text: "Four years of support to dissect tumor-reactive T cells and develop TCR-based immunotherapies for multiple myeloma.",
    link: "funding.html",
    linkText: "About the project",
    slideshow: false
  },
];

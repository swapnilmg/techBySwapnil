// Activities render in one date-sorted list. To add an entry, copy an object,
// set type to "conference", "hackathon" or "journal", and add one or more roles. Put media
// in static/activities/<activity-id>/ and reference it from the matching role.
// Photos use { src, alt, thumbnail? }; certificates use
// { type: "image" | "pdf", src, alt, thumbnail?, fit? }. An optional top-level
// `logo` shows next to the title - prefer a self-hosted path under
// static/activities/<activity-id>/ over an external URL, which can rot or
// (for signed CDN links) expire outright. Without a logo the site's favicon is
// shown; set `logo: null` to show nothing. Set `date.pending: true` when dates
// aren't announced yet so the entry still shows as upcoming on the home page.
// A role can carry an optional `detail` line (talk title, session, time).
const activities = [
  {
    id: 'etic-2026',
    type: 'conference',
    shortName: 'IEEE ETIC 2026',
    name: 'IEEE Engineering, Technology and Innovation Conference (ETIC 2026)',
    date: {
      start: '2026-12-11',
      end: '2026-12-12',
      label: 'Dec 11–12, 2026'
    },
    location: 'Pacific States University, Los Angeles, California, USA',
    description:
      'An IEEE conference organised with the World Research Union, bringing together academics, researchers, industry professionals, and innovators to share research and explore international collaboration.',
    url: 'https://eticonference.com/',
    linkLabel: 'Conference website',
    // The site has no usable icon, so show none rather than a generic globe.
    logo: null,
    roles: [
      {
        title: 'Technical Advisory Committee Member',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/etic-2026/advisory-committee-certificate.pdf',
            thumbnail: '/activities/etic-2026/advisory-committee-certificate.webp',
            alt: 'IEEE ETIC 2026 Technical Advisory Committee certificate of appreciation',
            fit: 'contain'
          }
        ]
      },
      {
        title: 'Session Chair',
        url: 'https://eticonference.com/program.php#face-to-face',
        photos: [],
        certificates: []
      },
      {
        title: 'Author, Book Release Premiere',
        detail: 'Teaching Machines to Count · Dec 11',
        photos: [],
        certificates: []
      }
    ]
  },
  {
    id: 'paul-2026',
    type: 'conference',
    shortName: 'PAUL 2026',
    name: '9th International Conference on Pattern Analysis, Understanding and Learning (PAUL 2026)',
    date: {
      start: '2026-12-03',
      end: '2026-12-05',
      label: 'Dec 3–5, 2026'
    },
    location: 'Poornima University, Jaipur, Rajasthan, India',
    description:
      'An international conference on pattern analysis, machine learning and their applications, organised by the Research & Development Cell of Poornima University.',
    roles: [
      {
        title: 'Reviewer',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/paul-2026/reviewer-certificate.pdf',
            thumbnail: '/activities/paul-2026/reviewer-certificate.webp',
            alt: 'PAUL 2026 reviewer certificate of appreciation',
            fit: 'contain'
          }
        ]
      }
    ]
  },
  {
    id: 'jcmm-2026',
    type: 'journal',
    shortName: 'JCMM',
    name: 'Journal of Computers, Mechanical and Management',
    // Reviewing ran through 2026; dated by the certificate's issue date so
    // the entry sorts correctly.
    date: {
      start: '2026-11-14',
      label: '2026'
    },
    description:
      'A peer-reviewed, open-access journal (e-ISSN 3009-075X).',
    url: 'https://www.jcmm.co.in/',
    linkLabel: 'Journal website',
    roles: [
      {
        title: 'Peer Reviewer',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/jcmm-2026/reviewer-certificate.pdf',
            thumbnail: '/activities/jcmm-2026/reviewer-certificate.webp',
            alt: 'Journal of Computers, Mechanical and Management reviewer recognition certificate, 2026'
          }
        ]
      }
    ]
  },
  {
    id: 'great-lakes-ai-week-2026',
    type: 'conference',
    shortName: 'Great Lakes AI Week 2026',
    name: 'Great Lakes AI Week 2026 – AI Leadership Summit',
    date: {
      start: '2026-11-10',
      end: '2026-11-12',
      label: 'Nov 10–12, 2026'
    },
    location: 'Bowling Green State University & University of Toledo, Ohio',
    description:
      "The Midwest's AI week, hosted by the Enterprise Technology Association at BGSU and the University of Toledo: a two-day leadership conference anchoring a week of programming and AI Ready Ohio certification workshops.",
    url: 'https://www.greatlakesaiweek.com/agenda',
    linkLabel: 'Agenda',
    roles: [
      {
        title: 'Speaker',
        detail:
          '"GenAI Agents for the Workflows That Actually Resist Automation" · Thu, Nov 12, 3:00–3:30 PM ET, University of Toledo',
        url: 'https://www.greatlakesaiweek.com/agenda',
        photos: [],
        certificates: []
      }
    ]
  },
  {
    id: 'temsmet-2026',
    type: 'conference',
    shortName: 'IEEE TEMSMET 2026',
    name:
      '5th IEEE International Conference on Technology and Engineering Management for Societal Impact (IEEE TEMSMET 2026)',
    date: {
      start: '2026-10-29',
      end: '2026-10-31',
      label: 'Oct 29–31, 2026'
    },
    location: 'Symbiosis Institute of Technology, Hyderabad, India',
    description:
      'An IEEE conference on technology and engineering management for societal impact, hosted by Symbiosis Institute of Technology, Hyderabad.',
    roles: [
      {
        title: 'Session Chair (Virtual)',
        detail: 'Session OL-30-13 · Oct 30, 1:00–2:10 PM IST',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/temsmet-2026/session-chair-certificate.pdf',
            thumbnail: '/activities/temsmet-2026/session-chair-certificate.webp',
            alt: 'IEEE TEMSMET 2026 Session Chair certificate',
            fit: 'contain'
          }
        ]
      },
      {
        title: 'Reviewer',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/temsmet-2026/reviewer-certificate.pdf',
            thumbnail: '/activities/temsmet-2026/reviewer-certificate.webp',
            alt: 'IEEE TEMSMET 2026 Reviewer certificate of appreciation'
          }
        ]
      }
    ]
  },
  {
    id: 'hackohio-2026',
    type: 'hackathon',
    name: 'HackOHI/O',
    edition: '2026',
    date: {
      start: '2026-10-23',
      end: '2026-10-25',
      label: 'Oct 23–25, 2026'
    },
    organizer: 'The Ohio State University',
    description:
      "Ohio State University's student hackathon. Judges score teams by reviewing project video submissions and joining live discussions with the teams.",
    url: 'https://hack.osu.edu/',
    linkLabel: 'Website',
    roles: [
      {
        title: 'Judge',
        photos: [],
        certificates: []
      }
    ]
  },
  {
    id: 'gicite-2026',
    type: 'conference',
    shortName: 'GICITE 2026',
    name:
      'IEEE Germany–India Conference on Innovation, Technology, and Engineering (GICITE 2026)',
    date: {
      start: '2026-11-06',
      end: '2026-11-07',
      label: 'Nov 6–7, 2026'
    },
    location: 'Technische Universität Berlin, Germany',
    description:
      'An IEEE conference sponsored by the World Research Union (WRU) and the London College of Applied Research and Education (LCARE), bringing together researchers, industry leaders, and practitioners across innovation, technology, and engineering.',
    url: 'https://gicite.com/',
    linkLabel: 'Conference website',
    logo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/rIkK0kfFHVgUh9kC/gicite-logo-WyfHMbE1gjLDduJh.jpg',
    roles: [
      {
        title: 'Technical Advisory Committee Member',
        url: 'https://gicite.com/people',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/gicite-2026/advisory-committee-certificate.pdf',
            thumbnail: '/activities/gicite-2026/advisory-committee-certificate.webp',
            alt: 'GICITE 2026 Advisory Committee Member certificate of appreciation'
          }
        ]
      },
      {
        title: 'Session Chair (Virtual)',
        detail: 'Session 12 · Nov 7, 11:00 AM–1:00 PM CET',
        url: 'https://gicite.com/people',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/gicite-2026/session-chair-certificate.pdf',
            thumbnail: '/activities/gicite-2026/session-chair-certificate.webp',
            alt: 'GICITE 2026 Session Chair certificate of appreciation'
          }
        ]
      },
      {
        title: 'Invited Talk (Virtual)',
        detail: 'Session 10 · Nov 7, 9:10–9:20 AM CET',
        url: 'https://gicite.com/speakers',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/gicite-2026/invited-talk-certificate.pdf',
            thumbnail: '/activities/gicite-2026/invited-talk-certificate.webp',
            alt: 'GICITE 2026 Invited Speaker certificate of appreciation'
          }
        ]
      },
      {
        title: 'Technical Reviewer',
        photos: [],
        certificates: []
      }
    ]
  },
  {
    id: 'icieee-2026',
    type: 'conference',
    shortName: 'ICIEEE 2026',
    name:
      'International Conference on Innovations in Electronics and Electrical Engineering (ICIEEE-2026)',
    date: {
      start: '2026-09-11',
      end: '2026-09-12',
      label: 'Sep 11–12, 2026'
    },
    location: 'MAHSA University, Kuala Lumpur, Malaysia',
    description:
      'An IEEE conference supported by the World Research Union, focused on interdisciplinary collaboration and advances across electronics and electrical engineering.',
    url: 'https://icieee.com/2026',
    linkLabel: 'Conference website',
    logo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=388,fit=crop/Y4LvJoNnaMueRzXo/icieee-YleQyLbDR4FlkLpv.jpg',
    roles: [
      {
        title: 'Technical Advisor',
        url: 'https://icieee.com/committee',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/icieee-2026/technical-advisor-certificate.pdf',
            thumbnail:
              '/activities/icieee-2026/technical-advisor-certificate.webp',
            alt: 'ICIEEE 2026 Advisory Committee certificate of appreciation'
          }
        ]
      },
      {
        title: 'Session Chair (Virtual)',
        url: 'https://icieee.com/committee',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/icieee-2026/session-chair-certificate.pdf',
            thumbnail: '/activities/icieee-2026/session-chair-certificate.webp',
            alt: 'ICIEEE 2026 Session Chair certificate of appreciation'
          }
        ]
      },
      {
        title: 'Invited Talk (Virtual)',
        url: 'https://icieee.com/committee',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/icieee-2026/invited-talk-certificate.pdf',
            thumbnail: '/activities/icieee-2026/invited-talk-certificate.webp',
            alt: 'ICIEEE 2026 Invited Speaker certificate of appreciation'
          }
        ]
      }
    ]
  },
  {
    id: 'bincom-hackathon-6',
    type: 'hackathon',
    name: 'Bincom Hackathon',
    edition: '6.0',
    date: {
      start: '2026-09-18',
      end: '2026-09-19',
      label: 'Sep 18–19, 2026'
    },
    format: 'Hybrid',
    organizer: 'Bincom Dev Center',
    description:
      'A 24-hour innovation sprint for building working software solutions powered by generative AI.',
    url: 'https://hackathon.bincomdevcenter.com/',
    linkLabel: 'Website',
    // Signed Instagram CDN URL (oh=/oe= params) - this WILL expire. Replace
    // with a self-hosted /activities/bincom-hackathon-6/logo.jpg before then.
    logo: 'https://scontent-sea5-1.cdninstagram.com/v/t51.2885-19/385897698_703753704471021_4963614362407075327_n.jpg?_nc_cat=100&ccb=7-5&_nc_sid=bf7eb4&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4zMjguQzMifQ%3D%3D&_nc_ohc=nScxAqr5tcwQ7kNvwEZw2fu&_nc_oc=AdoQEEdexanpu_snNksG6UJdaRkulkje60ShldG_4IiUEbRKG5dUmWputVbs-Q6ZEmI&_nc_zt=24&_nc_ht=scontent-sea5-1.cdninstagram.com&_nc_ss=7b6a8&oh=00_AQPHT_QemFaFJZ6HxdQQTf-rZNKpGju_akmbjZIHMAGFdg&oe=6AC8B2DA',
    roles: [
      {
        title: 'Judge',
        photos: [],
        certificates: [
          {
            type: 'pdf',
            src: '/activities/bincom-hackathon-6/letter-of-appreciation.pdf',
            thumbnail:
              '/activities/bincom-hackathon-6/letter-of-appreciation.webp',
            alt: 'Bincom Hackathon 6.0 judging letter of appreciation',
            fit: 'contain'
          }
        ]
      }
    ]
  },
  {
    id: 'hack-for-humanity-summer-2026',
    type: 'hackathon',
    name: 'Hack for Humanity',
    edition: 'Summer 2026',
    date: {
      start: '2026-08-07',
      end: '2026-09-04',
      label: 'Aug 7–Sep 4, 2026'
    },
    format: 'Online',
    description:
      'A month-long event creating technology solutions for mental and physical health issues, with an optional focus on AI.',
    url: 'https://hack-for-humanity-summer-26.devpost.com/',
    linkLabel: 'Devpost',
    logo: 'https://yt3.googleusercontent.com/TBjvxDxqjcXslWHFqVLyNgHaQfB9rA3mpo4TaDshP6H9SGtBNOepsuaoNJDaP8834fBr2FinaQ=s160-c-k-c0x00ffffff-no-rj',
    roles: [
      {
        title: 'Judge',
        photos: [],
        certificates: [
          {
            type: 'image',
            src: '/activities/hack-for-humanity-summer-2026/judge-certificate.webp',
            thumbnail:
              '/activities/hack-for-humanity-summer-2026/judge-certificate-thumbnail.webp',
            alt: 'Hack for Humanity Summer 2026 Judge certificate',
            fit: 'contain'
          }
        ]
      },
      {
        title: 'Mentor',
        url: 'https://hack-for-humanity-summer-26.devpost.com/',
        photos: [],
        certificates: [
          {
            type: 'image',
            src: '/activities/hack-for-humanity-summer-2026/mentor-certificate.webp',
            thumbnail:
              '/activities/hack-for-humanity-summer-2026/mentor-certificate-thumbnail.webp',
            alt: 'Hack for Humanity Summer 2026 Mentor certificate',
            fit: 'contain'
          }
        ]
      }
    ]
  },
  {
    id: 'volthacks-2026',
    type: 'hackathon',
    name: 'VoltHacks',
    edition: '2026',
    date: {
      start: '2026-05-22',
      end: '2026-09-13',
      label: 'May 22–Sep 13, 2026'
    },
    format: 'Online',
    organizer: 'VoltHacks',
    description:
      'A hackathon focused on building real-world solutions using hardware, IoT, and AI.',
    url: 'https://volthacks.devpost.com/',
    linkLabel: 'Devpost',
    logo: 'https://d112y698adiu2z.cloudfront.net/photos/production/challenge_thumbnails/004/620/967/datas/medium.png',
    roles: [
      {
        title: 'Judge',
        photos: [],
        certificates: [
          {
            type: 'image',
            src: '/activities/volthacks-2026/judge-certificate.webp',
            thumbnail:
              '/activities/volthacks-2026/judge-certificate-thumbnail.webp',
            alt: 'VoltHacks 2026 Judge certificate of recognition'
          }
        ]
      }
    ]
  }
]

export default activities

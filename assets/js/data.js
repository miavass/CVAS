/* ==========================================================================
   CVAS — site content
   --------------------------------------------------------------------------
   THIS IS THE FILE TO EDIT when you add a year or a partner. Nothing else
   needs to change: the symposium page and the partner directory both build
   themselves from what is here.

   Text wrapped in [SQUARE BRACKETS] is content CEPAR still has to supply.
   It renders highlighted on the page so nothing goes live by accident.

   Deliberately plain JavaScript (not JSON) so the pages also work when you
   open the files directly from your computer, without a web server.
   ========================================================================== */

var CVAS_DATA = {

  /* ----------------------------------------------------------------------
     YEARS — one entry per symposium. Add 2026 by copying a block.
     The newest year should be LAST; the page opens on it by default.
     ---------------------------------------------------------------------- */
  years: [
    {
      year: '2023',
      heading: 'The first symposium, 2023',
      mission: '[ADD 2023 MISSION STATEMENT]',
      context: '[ADD ONE PARAGRAPH ON WHY THE SYMPOSIUM STARTED — the gap it was built to fill.]',
      attendance: '[N]',
      audience: '[ADD AUDIENCE BREAKDOWN]',
      outcomes: '[ADD MEASURABLE OUTCOMES]',
      changed: 'First year — nothing to compare against yet.',
      challenges: '[ADD CHALLENGES]',
      strengths: '[ADD WHAT WORKED AND WAS KEPT]',
      institutions: '[ADD PARTNER INSTITUTIONS AND KEY STAKEHOLDERS]',
      funding: '[ADD 2023 FUNDING SOURCES]',
      programme: [
        {
          kind: 'Panel',
          title: 'Asylum Evaluations: A Family Doctor\u2019s Perspective',
          note: 'Lucy M. Candib, MD, on caring for patients going through asylum, how scars may have come about, and delivering trauma-informed care with proper training.'
        },
        {
          kind: 'Programme',
          title: '[ADD REMAINING 2023 SESSIONS]',
          note: 'Keynote, panels and breakout rooms from the first year.'
        }
      ],
      archive: [
        { label: '[ADD LINK TO 2023 MATERIALS]', href: '' }
      ]
    },

    {
      year: '2024',
      heading: 'The 2024 symposium',
      mission: '[ADD MISSION STATEMENT — from the 2024 overview deck]',
      context: 'The second year kept the three-part shape of the first: a keynote, a panel of people speaking from their own experience of the asylum system, and concurrent breakout rooms in the afternoon.',
      attendance: '[N]',
      audience: 'Largely Tufts — across medicine, dental, public health and undergraduate programmes. [ADD FULL DEMOGRAPHIC BREAKDOWN]',
      outcomes: '[ADD MEASURABLE OUTCOMES]',
      changed: '[ADD WHAT WAS MODIFIED FROM 2023]',
      challenges: '[ADD CHALLENGES]',
      strengths: 'The lived experience panel and the breakout format both carried forward.',
      institutions: '[ADD PARTNER INSTITUTIONS AND KEY STAKEHOLDERS]',
      funding: 'Office of Multicultural Affairs · Massachusetts Medical Society · TUSM AMA-MMS Chapter · Graduate Degree Programs SAF · Tisch College of Civic Life Fund · Student Council Fund',
      programme: [
        {
          kind: 'Keynote',
          title: 'Dr. Aura Obando',
          note: 'Care for patients experiencing homelessness and displacement.'
        },
        {
          kind: 'Panel',
          title: 'Lived experience panel',
          note: 'Speakers describe the asylum process in their own words.'
        },
        {
          kind: 'Panel',
          title: 'Immigrant Health and Medical Professionals\u2019 Role — Advocacy, Charity or Solidarity?',
          note: 'Julia Koehler, MD, on ICE raids in New Bedford, the uneven weight of COVID across Boston neighbourhoods and income levels, Chelsea as an \u201cessential city,\u201d and the line between individual solidarity and policy-level advocacy.'
        },
        {
          kind: 'Breakouts',
          title: 'Four concurrent rooms',
          note: 'Including Health Tech Without Borders in room 3. [ADD REMAINING ROOM TITLES]'
        }
      ],
      archive: [
        { label: 'Overview presentation', href: 'https://docs.google.com/presentation/d/1jMS_pRgHFDItc4xIjHDVC_aVllLl38vSPxfkA938EM0/edit' },
        { label: 'Logistics and keynote notes', href: 'https://docs.google.com/document/d/1Zg7gSyctzmhmUb2DsYDrtR0FL57WP6Hk33b9eGFpjKU/edit' },
        { label: 'Breakout room titles', href: 'https://docs.google.com/presentation/d/1Cc5kdHbu-q9ITFD5Meu0P-OIRZRBdB5axGYx8tlQmZg/edit' },
        { label: '2024 materials folder', href: 'https://drive.google.com/drive/folders/1rTeRrsM1KxYuVVosN7RIrfIUglP8uMRF' }
      ]
    },

    {
      year: '2025',
      heading: 'The 2025 symposium',
      mission: '[ADD 2025 MISSION STATEMENT]',
      context: '[ADD ONE PARAGRAPH ON WHAT THE THIRD YEAR SET OUT TO DO]',
      attendance: '[N]',
      audience: '[ADD AUDIENCE BREAKDOWN]',
      outcomes: '[ADD MEASURABLE OUTCOMES]',
      changed: '[ADD WHAT WAS MODIFIED FROM 2024]',
      challenges: '[ADD EXISTING CHALLENGES]',
      strengths: '[ADD STRENGTHS THAT WERE ADAPTED]',
      institutions: '[ADD PARTNER INSTITUTIONS AND KEY STAKEHOLDERS]',
      funding: '[ADD 2025 FUNDING SOURCES]',
      programme: [
        { kind: 'Keynote', title: '[ADD KEYNOTE SPEAKER]', note: '[ADD ONE LINE]' },
        { kind: 'Panel', title: '[ADD PANEL]', note: '[ADD ONE LINE]' },
        { kind: 'Breakouts', title: '[ADD BREAKOUT ROOMS]', note: '[ADD ONE LINE]' },
        { kind: 'Other', title: '[ADD ANYTHING NEW IN 2025]', note: '[ADD ONE LINE]' }
      ],
      archive: [
        { label: '2025 materials folder', href: 'https://drive.google.com/drive/folders/1Blm52cBAYPHgwLVV2I4zpqi2_tzQDGcZ' }
      ]
    }
  ],

  /* ----------------------------------------------------------------------
     PARTNERS — the directory. `field` and `years` drive the filters, so
     reuse an existing field name where one fits rather than inventing a
     near-duplicate ("Health tech" vs "Health technology").

     Every partner should approve their own three sentences and their
     contact details before this goes public.
     ---------------------------------------------------------------------- */
  partners: [
    {
      name: 'Lucy M. Candib, MD',
      field: 'Family medicine',
      years: ['2023'],
      bio: 'Professor Emerita at UMass Chan Medical School and a family physician whose work centres on trauma-informed primary care. At the 2023 symposium she presented \u201cAsylum Evaluations: A Family Doctor\u2019s Perspective.\u201d She spoke on caring for patients going through asylum, how scars may have come about, and what training a clinician needs before taking that work on.',
      contact: '[ADD EMAIL]',
      links: [
        { label: 'Slides: Asylum Evaluations', href: 'https://docs.google.com/presentation/d/1ewZs1zTMFmUh4LC5xRXvYWkZF3tBos-6/edit' }
      ]
    },
    {
      name: 'Julia Koehler, MD',
      field: 'Immigrant health',
      years: ['2024'],
      bio: 'A physician whose work sits where infectious disease meets immigrant health in Greater Boston. Her 2024 panel, \u201cImmigrant Health and Medical Professionals\u2019 Role — Advocacy, Charity or Solidarity?\u201d, set ICE raids in New Bedford and the uneven weight of COVID across Boston neighbourhoods against the daily work of the clinic. She asks where individual solidarity ends and policy-level advocacy has to begin.',
      contact: '[ADD EMAIL]',
      links: [
        { label: 'Slides: Advocacy, Charity or Solidarity?', href: 'https://docs.google.com/presentation/d/1no3XlRDN9VDPRj-odrW7ZcNHgXcvBgT4/edit' }
      ]
    },
    {
      name: 'Stella Nam, MS',
      field: 'Health technology',
      years: ['2024'],
      bio: 'A recent graduate of the Master of Science in Computational Biology from the Harvard T.H. Chan School of Public Health. She works as a data analyst in genomic medicine at MGH and the Broad Institute, and serves as Program Coordinator for Health Tech Without Borders. She led breakout room 3 on delivering care where health systems have broken down.',
      contact: '[ADD EMAIL]',
      links: [
        { label: 'Slides: Health Tech Without Borders', href: 'https://docs.google.com/presentation/d/1feYHZuvaeleXqPzoR-2KxXp_is_gKL6W/edit' }
      ]
    },
    {
      name: 'Rakiya Mohamed, MPH',
      field: 'Language access',
      years: ['2024'],
      bio: 'Founder and Executive Director of Reliable Language Resources. The company provides healthcare interpreting and translation, and exists to close the communication gap between community members and their providers. [ADD HER ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Martha L. Forero, DMD',
      field: 'Dental public health',
      years: ['2024'],
      bio: 'Assistant Professor at Tufts University School of Dental Medicine, in the Department of Public Health and Community Service and the Department of Pediatric Dentistry. She directs the Josiah Quincy school-based dental clinic and co-directs the pediatric community service-learning rotation. [ADD HER ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Israel Adeleye, DMD, MPH',
      field: 'Dental public health',
      years: ['2024'],
      bio: 'A general dentist with ten years of experience in public health dentistry across clinical and leadership roles. He currently lives and practises in the Bangor area. [ADD HIS ROLE AT THE SYMPOSIUM IN ONE SENTENCE]',
      contact: '[ADD EMAIL]',
      links: []
    },
    {
      name: 'Ayesiga Herbert',
      field: 'Community advocacy',
      years: ['2024'],
      bio: 'A social worker from Uganda who works with marginalised communities, in both established and emerging organisations. He coordinates Uganda PFLAG and leads the Digital Inclusion Community of Practice under the Digital Human Rights Lab, after serving as Programs Director at Icebreakers Uganda. His initiatives promote rights, acceptance and mental health awareness. [CONFIRM WITH HIM HOW HE WOULD LIKE TO BE DESCRIBED BEFORE PUBLISHING]',
      contact: '[ADD EMAIL]',
      links: []
    }
  ],

  /* ----------------------------------------------------------------------
     RESOURCES — grouped by topic on the resources page.
     ---------------------------------------------------------------------- */
  resources: [
    {
      topic: 'Refugee and asylum care',
      items: [
        {
          title: 'Asylum Evaluations: A Family Doctor\u2019s Perspective',
          meta: 'Lucy M. Candib, MD · 2023',
          href: 'https://docs.google.com/presentation/d/1ewZs1zTMFmUh4LC5xRXvYWkZF3tBos-6/edit'
        }
      ]
    },
    {
      topic: 'Advocacy and solidarity in primary care',
      items: [
        {
          title: 'Immigrant Health and Medical Professionals\u2019 Role — Advocacy, Charity or Solidarity?',
          meta: 'Julia Koehler, MD · 2024',
          href: 'https://docs.google.com/presentation/d/1no3XlRDN9VDPRj-odrW7ZcNHgXcvBgT4/edit'
        }
      ]
    },
    {
      topic: 'Health technology',
      items: [
        {
          title: 'Health Tech Without Borders',
          meta: 'Stella Nam, MS · breakout room 3',
          href: 'https://docs.google.com/presentation/d/1feYHZuvaeleXqPzoR-2KxXp_is_gKL6W/edit'
        }
      ]
    },
    {
      topic: 'Running a symposium',
      items: [
        {
          title: 'Planning an event, 12 months out to the day itself',
          meta: 'CEPAR planning document',
          href: 'https://docs.google.com/document/d/1qLIWaS7N059EuB7ZrnrEkVhPIfArZcriZr_xnQ85lQA/edit'
        }
      ]
    }
  ],

  /* The RSVP form. Replace with the PUBLISHED form link (the one that ends
     in /viewform), not the editing link. */
  rsvpUrl: 'https://docs.google.com/forms/d/1IoqomjWptstRrInUbmWiwbtZ9pzEtv9oGpJ7ZdKhrjY/viewform'
};

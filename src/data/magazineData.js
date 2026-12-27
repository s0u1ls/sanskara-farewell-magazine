// =============================================================================
// THE FAREWELL TIMES — SANSKARA SCHOOL | CLASS OF 2025–2027
// Pre-filled with real photos & teacher farewell messages from
// Farewell_Times_Commerce.pptx.pdf and your uploaded batch archives.
// Click ANY photo slot or text block in the browser to edit on the spot!
// =============================================================================

export const INITIAL_MAGAZINE_DATA = {
  topHeader: 'SANSKARA SCHOOL | CLASS OF 2025–2027',
  schoolName: 'SANSKARA SCHOOL',
  academicYear: '2025–2027',
  issueMeta: 'FINAL EDITION · BATCH OF 2026–2027',
  schoolCrest: './sanskara-logo.png', // Official Sanskara School logo (clickable to replace)
  coverTagline: 'WE CAME AS STRANGERS, BUT LEAVE AS FAMILY!!!',
  coverCaption:
    'From morning assembly whispers and borrowed notes to Wayanad trails, Green Marathon runs, Onam mornings, and laughter louder than the last bell — this edition belongs to every single one of us.',
  coverSideNotesLeft: [
    {
      heading: 'DISPATCH 01 · ARCHIVE',
      text: 'Shared tiffins, window-seat daydreams, emergency notes copied five minutes before the bell, and laughter echoing down every corridor.',
    },
    {
      heading: 'WAYS WE SURVIVED',
      text: 'Group study sessions that turned into playlists, frantic record submissions, canteen breaks, and friends who always showed up.',
    },
    {
      heading: 'THE SOUNDTRACK',
      text: 'Guitar riffs on campus, off-key bus anthems on the road to Wayanad, and a chorus yelling "Ma’am, five more minutes!"',
    },
  ],
  coverSideNotesRight: [
    {
      heading: 'FIELD NOTES · 2025–27',
      text: 'Time moves slowly during Monday morning periods and impossibly fast when you realize it’s your final year together.',
    },
    {
      heading: 'CORE CONSTANTS',
      text: 'Loyalty: infinite. Attendance: negotiable. Inside jokes: impossible to explain to anyone outside this batch.',
    },
    {
      heading: 'DEDICATION',
      text: 'To the teachers who guided us with warmth and patience, and to the classmates who made Sanskara feel like home.',
    },
  ],

  // ---------------------------------------------------------------------------
  // DUAL-EDITION DATA
  // Switching editions ONLY swaps:
  //   • Page 1: coverPhoto + badge ("COMMERCE EDITION" / "SCIENCE EDITION")
  //   • Page 4: teacher farewell letters & teacher Polaroid photos
  // Pages 2 & 3 stay identical across both editions.
  // ---------------------------------------------------------------------------
  editions: {
    commerce: {
      id: 'commerce',
      label: 'Commerce Edition',
      badge: 'COMMERCE EDITION',
      shortBadge: 'COMMERCE',
      accentColor: '#c2410c', // burnt orange (matches Sanskara logo)
      secondaryColor: '#be185d', // magenta
      coverPhoto: './photos/pdf/p1_3.jpg', // Real Commerce group photo from PDF
      coverPhotoPosition: 'center center',
      coverBackdropPhoto: './photos/pdf/p2_11.jpg',
      coverSecondCaption: "Class of '27 · A year of memories",
      teacherHeading: 'Words From Our Mentors',
      teacherSubheading: 'Commerce Edition · Class of 2025–2027',
      teachers: [
        {
          id: 'com-t1',
          name: 'Vidhya Mam',
          role: 'TEACHER · COMMERCE',
          subject: 'Sanskara School · Mentor',
          photo: './photos/pdf/p4_2.jpg', // Real Vidya Ma'am classroom selfie from PDF
          photoPosition: '32% 30%',
          polaroidCaption: "With love, Vidya Ma’am",
          message:
            "Though my journey at this school has come to an end, the memories we’ve created together will always stay with me. Each of you has left behind a little memory, and a special moment that I will cherish. Keep believing in yourselves, stay true to who you are, and never stop dreaming big. Wishing each one of you a future filled with happiness, success and wonderful opportunities. You will always have a special place in my memories. ❤️",
          signOff: 'With lots of love and best wishes,\nVidya Ma’am 🥰',
          tapeColor: 'rgba(241, 229, 198, 0.9)',
          cardTilt: '-0.6deg',
          polaroidTilt: '-2.2deg',
        },
        {
          id: 'com-t2',
          name: 'Aprana Mam',
          role: 'CLASS TEACHER · COMMERCE',
          subject: 'Sanskara School · Mentor',
          photo: './photos/pdf/p4_1.jpg', // Real Aprana Mam steps group photo from PDF
          photoPosition: 'center 26%',
          polaroidCaption: 'My lovely chakkarass ♥',
          message:
            "My lovely chakkarass\n\nOur journey together has been filled with countless memories, laughter, learning, little challenges and beautiful moments that I will always cherish. Being your class teacher has been a wonderful experience, and each one of you has made this journey special in your own way.\n\nAs you step into a new chapter of your lives, remember that success is not just about reaching your goals but also about becoming good human beings. Believe in yourselves, stay confident, work hard and never be afraid to dream big.\n\nI may not be with you in every step of your future journey, but my blessings and best wishes will always be with you. No matter where life takes you, you will always hold a special place in my heart.\n\nFly high, shine bright and make us proud!",
          signOff: 'With lots of love, prayers and best wishes,\nYour Class Teacher ❤️',
          tapeColor: 'rgba(232, 220, 194, 0.9)',
          cardTilt: '0.5deg',
          polaroidTilt: '2deg',
        },
      ],
    },

    science: {
      id: 'science',
      label: 'Science Edition',
      badge: 'SCIENCE EDITION',
      shortBadge: 'SCIENCE',
      accentColor: '#0f766e', // teal
      secondaryColor: '#b91c1c', // crimson
      coverPhoto: './photos/pdf/p1_4.jpg', // Real seated batch photo from PDF
      coverPhotoPosition: 'center 30%',
      coverBackdropPhoto: './photos/pdf/p2_3.jpg',
      coverSecondCaption: "Class of '27 · A year of memories",
      teacherHeading: 'Words From Our Mentors',
      teacherSubheading: 'Science Edition · Class of 2025–2027',
      teachers: [
        {
          id: 'sci-t1',
          name: 'Ambily Mam',
          role: 'CLASS TEACHER · GRADE 11',
          subject: 'Science · Mentor',
          photo: './photos/p19.jpg',
          photoPosition: 'center 25%',
          polaroidCaption: 'Forever my dear Kudos ♥',
          message:
            'To My Dearest Kudos,\n\nBeing your class teacher in Grade 11 was one of the most beautiful experiences of my journey at Sanskara. The memories, laughter, affection and special bond we shared will always remain close to my heart.\n\nThough I am no longer a part of Sanskara, being able to share this special moment of your farewell means everything to me.\n\nAs you step into a new chapter, I wish each of you a bright future filled with success, happiness, good health and, above all, a beautiful life surrounded by love and a healthy, happy family.\n\nYou will always be my dear Kudos, and a part of my heart!',
          signOff: 'Ambily Mam ❤️',
          tapeColor: 'rgba(241, 229, 198, 0.9)',
          cardTilt: '-0.8deg',
          polaroidTilt: '1.8deg',
        },
        {
          id: 'sci-t2',
          name: 'Dhanya Mam',
          role: 'TEACHER · SCIENCE',
          subject: 'Science · Mentor',
          photo: './photos/p41.jpg',
          photoPosition: 'center 25%',
          polaroidCaption: 'Dream big, stay humble ★',
          message:
            'To My Dear Children,\n\nIt is hard to believe that the time has come to say goodbye to a batch that has become such a special part of my journey as a teacher. From our classroom lessons and examination preparations to the laughter, little conversations, reminders and occasional moments of strictness, every experience has added something beautiful to our memories. I have seen your strengths, your struggles, your achievements and your moments of self-doubt. Every reminder came from a genuine desire to see you grow into confident, responsible and kind individuals. There will be unexpected turns, failures and moments when you question yourselves. Never give up. Have the courage to try again, believe in your abilities and remember that one setback can never define your future.\n\nAs you step into a new world, dream big but stay humble. Work hard, respect others, value your parents and never compromise on being a good human being. Success is not measured only by marks, degrees or positions, but also by the kindness you show and the difference you make in the lives of others!!',
          signOff: 'Dhanya Mam ❣️',
          tapeColor: 'rgba(232, 220, 194, 0.9)',
          cardTilt: '0.6deg',
          polaroidTilt: '-1.8deg',
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // PAGE 2 — INSIDE LEFT: "BACK TO CHILDHOOD" (Shared High-Contrast B&W Collage)
  // Uses grayscale + contrast-125 on every uploaded photo automatically.
  // ---------------------------------------------------------------------------
  page2: {
    kicker: 'ARCHIVE · SHARED MEMORIES · PAGE 02',
    title: 'BACK TO',
    titleAccent: 'CHILDHOOD',
    subtitle: 'Before the blazers, before the boards — small hands, loud laughs, and early corridors that raised us.',
    stampTop: 'THEN',
    stampBottom: '2025–2027',
    handwrittenNote: 'we really grew up here →',
    footerCaption: 'High-contrast B&W archive · Click any frame to drop in a childhood throwback.',
    slots: [
      { id: 'p2-1', src: './photos/pdf/p2_2.jpg', caption: 'Huddle Circle', pos: 'center center' },
      { id: 'p2-2', src: './photos/pdf/p2_7.jpg', caption: 'Farewell Night', pos: 'center 25%' },
      { id: 'p2-3', src: './photos/pdf/p2_3.jpg', caption: 'Under Campus Tree', pos: 'center 35%' },
      { id: 'p2-4', src: './photos/pdf/p2_12.jpg', caption: 'Green Marathon Run', pos: 'center 35%' },
      { id: 'p2-5', src: './photos/pdf/p2_11.jpg', caption: 'Onam Classroom', pos: 'center 35%' },
      { id: 'p2-6', src: './photos/pdf/p2_4.jpg', caption: 'Festive Smiles', pos: 'center 28%' },
      { id: 'p2-7', src: './photos/pdf/p2_13.jpg', caption: 'Late-Night Van', pos: 'center 30%' },
      { id: 'p2-8', src: './photos/pdf/p2_8.jpg', caption: 'Staircase Crew', pos: 'center 30%' },
      { id: 'p2-9', src: './photos/pdf/p2_10.jpg', caption: 'Sunny Courtyard', pos: 'center 32%' },
      { id: 'p2-10', src: './photos/p12.jpg', caption: 'Wayanad Shoes', pos: 'center center' },
      { id: 'p2-11', src: './photos/pdf/p2_9.jpg', caption: 'Corridor Classics', pos: 'center 28%' },
    ],
  },

  // ---------------------------------------------------------------------------
  // PAGE 3 — INSIDE RIGHT: "MEMORIES" (Shared Dark Charcoal Polaroid Scrapbook)
  // ---------------------------------------------------------------------------
  page3: {
    kicker: 'SHARED SCRAPBOOK · PAGE 03',
    title: 'MEMORIES',
    yearPill: '2025–2027',
    subtitle: 'taped-up moments, trip chaos & everything we never want to forget',
    handwrittenFooter: 'the best days were always the loud ones ♥',
    slots: [
      { id: 'p3-1', src: './photos/pdf/p3_22.jpg', caption: 'beach day forever!', pos: 'center 38%' },
      { id: 'p3-2', src: './photos/pdf/p3_4.jpg', caption: 'mirror chaos haha', pos: 'center center' },
      { id: 'p3-3', src: './photos/pdf/p3_8.jpg', caption: 'party hall crew', pos: 'center 35%' },
      { id: 'p3-4', src: './photos/pdf/p3_5.jpg', caption: 'evening gang!', pos: 'center 30%' },
      { id: 'p3-5', src: './photos/pdf/p3_15.jpg', caption: 'golden sunset glow', pos: 'center 30%' },
      { id: 'p3-6', src: './photos/pdf/p3_13.jpg', caption: 'waterfall trip', pos: 'center 30%' },
      { id: 'p3-7', src: './photos/pdf/p3_2.jpg', caption: 'onam drip 10/10', pos: 'center 28%' },
      { id: 'p3-8', src: './photos/pdf/p3_24.jpg', caption: 'heritage fort', pos: 'center 62%' },
      { id: 'p3-9', src: './photos/pdf/p3_14.jpg', caption: 'all-black evening', pos: 'center 30%' },
      { id: 'p3-10', src: './photos/pdf/p3_12.jpg', caption: 'non-stop laughs!', pos: 'center 28%' },
      { id: 'p3-11', src: './photos/pdf/p3_26.jpg', caption: 'bus ride legends ♥', pos: 'center 30%' },
    ],
  },
}

// ---------------------------------------------------------------------------
// A THOUSAND MILES, ONE HEART — central content file
// Every personal detail lives here. Placeholders are marked `placeholder: true`
// so they are never mistaken for real memories. Edit the same content visually
// from /studio (only you can see it).
// ---------------------------------------------------------------------------

export const defaultStory = {
  couple: {
    myName: "Me",
    herName: "My Love",
    myNickname: "Yours",
    herNickname: "Love",
  },
  dates: {
    // YYYY-MM-DD — leave empty until you set the real date (never invented)
    startDate: "",
    reunionDate: "",
    reunionLabel: "Our next reunion",
  },
  media: {
    couplePhotoUrl: "/assets/first-memory.jpg",
    musicTitle: "Your Love - Juris Fernandez",
    musicUrl: "/assets/your-love-juris-fernandez.mp3",
    videoMessageUrl: "",
  },
  words: {
    greeting: "Hey, my love...",
    openingLetter:
      "I made something special for you. Even though we're miles apart, there's a little place on the internet where it's always just us.\n\nTwo countries, two clocks, one heart that never quite stops thinking about the other. I wanted to build you somewhere quiet you can come back to on the days that feel long.\n\nScroll slowly. Read everything. This whole thing is yours.",
    openingSignoff: "Always yours",
    heroHeadline: "Two hearts. Two countries. One beautiful love story.",
    heroSubline:
      "From the Philippines to Taiwan, no distance can change what we have.",
    tagalogLine: "Kahit gaano kalayo, ikaw pa rin.",
    distanceQuote: "Distance means so little when someone means so much.",
    closingLine:
      "Out of all the places in this world, you're still my favorite destination.",
    finaleMessage:
      "No matter how many miles separate us, you will always have the closest place in my heart.",
    finalLine:
      "Until the day I can hold you again, remember that my heart is always with you.",
    surpriseMessage:
      "I keep thinking about the first minute after we land in the same city again. The part where we don't say anything at all.\n\nEverything here is a placeholder for the real thing: your name in my handwriting, our photos on these walls, the dates only we know. Fill it in with me.",
  },
  milestones: [
    {
      key: "met",
      date: "",
      title: "The day we met",
      description:
        "Somewhere between an ordinary day and the beginning of everything.",
      photoUrl: "",
      videoUrl: "",
      placeholder: true,
    },
    {
      key: "talk",
      date: "",
      title: "Our first conversation",
      description: "It started small, and then it didn't stop.",
      photoUrl: "/assets/b1690f69-560b-4ecc-bc1d-687faa66f1fc.jpg",
      videoUrl: "",
      placeholder: true,
    },
    {
      key: "date",
      date: "",
      title: "Our first date",
      description:
        "Two orders, one plate, and the kind of quiet you only get with the right person.",
      photoUrl: "/assets/first-date.jpg",
      videoUrl: "",
      placeholder: true,
    },
    {
      key: "memory",
      date: "",
      title: "A favourite memory",
      description: "No photograph does it justice. You had to be there.",
      photoUrl: "/assets/favorite-memory.jpg",
      videoUrl: "",
      placeholder: true,
    },
    {
      key: "distance",
      date: "",
      title: "When distance became part of our story",
      description:
        "Two airports, one goodbye, and a promise that outlasted it.",
      photoUrl: "/assets/distance.jpg",
      videoUrl: "",
      placeholder: true,
    },
    {
      key: "dreams",
      date: "",
      title: "The dreams we're saving for",
      description:
        "A shared calendar with nothing on it yet, and everything ahead.",
      photoUrl: "",
      videoUrl: "",
      placeholder: true,
    },
  ],
  letters: [
    {
      key: "miss",
      title: "Open when you miss me",
      note: "for the nights the bed feels too wide",
      body:
        "If you're reading this, it means I'm not beside you right now and you noticed.\n\nMiss me the way you miss a song you haven't heard in years — suddenly, completely, and all at once. Then remember that I'm doing the exact same thing a few hundred kilometres north.\n\nDistance is just geography. It has never once been the truth about us.",
      placeholder: true,
    },
    {
      key: "sad",
      title: "Open when you're sad",
      note: "for the heavy days",
      body:
        "You don't have to explain it to me. You don't have to be okay yet.\n\nPut your phone down after this, drink something warm, and let today be small. I'd carry it for you if I could reach.\n\nI love you on your worst day exactly as much as on your best one. Nothing about that changes from here.",
      placeholder: true,
    },
    {
      key: "tired",
      title: "Open when you're tired",
      note: "for when everything asks too much",
      body:
        "You are allowed to stop for the night. The work will still be there. The world will keep spinning without your permission.\n\nYou've been carrying so much so quietly that I forget to say it out loud: I see how hard you try.\n\nRest now. I'll be here when you wake up.",
      placeholder: true,
    },
    {
      key: "awake",
      title: "Open when you can't sleep",
      note: "for the quiet 2 a.m. hours",
      body:
        "Lie still and breathe with me for a second. In, hold, out.\n\nSomewhere right now I'm probably awake too, looking at the same impossible sky you are. Same moon, slightly different angle.\n\nNothing is wrong. You're just loved very loudly by someone who can't be there to say it.",
      placeholder: true,
    },
    {
      key: "hug",
      title: "Open when you need a hug",
      note: "for when words aren't enough",
      body:
        "Consider this the closest thing I can send: arms around you, chin on your head, no talking for a minute.\n\nWhen we're finally in the same city again, I'm going to hold you long enough that it gets slightly awkward for everyone around us. That's the plan. That's always been the plan.",
      placeholder: true,
    },
    {
      key: "love",
      title: "Open when you need to remember how much I love you",
      note: "for whenever you forget",
      body:
        "Let me be very clear about this part.\n\nOut of every person I've ever met, in every city I've ever stood in, it's you. Not by accident and not by default. By choice, every single day, including the hard ones.\n\nYou are not a chapter in my life. You're the whole book.",
      placeholder: true,
    },
  ],
  gallery: [
    {
      key: "g1",
      photoUrl: "/assets/b1690f69-560b-4ecc-bc1d-687faa66f1fc.jpg",
      caption: "Our conversation",
      date: "",
      videoUrl: "",
      placeholder: false,
    },
    ...Array.from({ length: 14 }, (_, index) => ({
      key: `bundled-gallery-${String(index + 1).padStart(2, "0")}`,
      photoUrl: `/assets/gallery-${String(index + 1).padStart(2, "0")}.jpg`,
      caption: "Our memory",
      date: "",
      videoUrl: "",
      placeholder: false,
    })),
  ],
  places: {
    ph: { city: "Manila", country: "Philippines", lat: 14.5995, lon: 120.9842 },
    tw: { city: "Taipei", country: "Taiwan", lat: 25.033, lon: 121.5654 },
  },
};

export default defaultStory;
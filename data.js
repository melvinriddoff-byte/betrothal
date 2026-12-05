/* =========================================================
   EDIT ONLY THIS FILE to change the invitation content.
   Dates use ISO format with India time offset: "YYYY-MM-DDTHH:MM:00+05:30"
   Leave a list empty ([]) or a value "" to hide that part.
   ========================================================= */
window.INVITE = {
  // The family sending the invitation (top of the main card)
  hosts: {
    names: "Mr. Michael & Mrs. Grace Michael",
    address: "Tholath House, Codacal, Tirur, Malappuram Dt."
  },

  bride: { name: "Aleena" },
  groom: {
    name: "Sajin",
    parents: "S/o Mr. Lazer Jayaraj & Mrs. Jessy Varghese",
    home: "Pandaraparambil House, Codacal, Malappuram"
  },

  verse: {
    text: "This is the Lord's doing; it is marvellous in our eyes",
    ref: "Psalm 118:23"
  },

  invitationText:
    "With grateful hearts and God's abundant blessings, we cordially invite you and your family to join us in celebrating the betrothal of our beloved daughter",

  // art: "rings" or "church" — the little hand-drawn illustration on each card
  // calendarFile: .ics file opened by "Add to calendar" on iPhone / computers (Android uses Google Calendar)
  events: [
    {
      title: "Betrothal",
      art: "rings",
      calendarFile: "assets/betrothal.ics",
      start: "2027-01-02T11:30:00+05:30",
      end: "",
      venue: "CSI Parish Hall, Codacal",
      address: "Alathiyoor - Kodakkal Rd, Codacal, Thirunavaya, Kerala 676108",
      mapQuery: "VX76+6MH, Alathiyoor - Kodakkal Rd, Codacal, Thirunavaya, Kerala 676108"
    },
    {
      title: "Holy Matrimony",
      art: "church",
      calendarFile: "assets/holy-matrimony.ics",
      start: "2027-01-11T10:30:00+05:30",
      end: "",
      venue: "Fritz Memorial CSI Church, Codacal",
      address: "Alathiyoor - Kodakkal Rd, Codacal, Thirunavaya, Kerala 676108",
      mapQuery: "VX76+6MH, Alathiyoor - Kodakkal Rd, Codacal, Thirunavaya, Kerala 676108"
    }
  ],

  gallery: [
    { src: "assets/g1.jpg", caption: "a promise" },
    { src: "assets/g2.jpg", caption: "white roses" },
    { src: "assets/g3.jpg", caption: "pure joy" },
    { src: "assets/g4.jpg", caption: "His light" }
  ],

  rsvp: {
    whatsapp: "", // country code + number, no "+" or spaces — empty hides the RSVP card
    deadline: "",
    contacts: []  // e.g. { label: "Bride's family", name: "Michael", phone: "+91 ....." }
  },

  livestream: "",
  music: "assets/music.mp3",
  closingNote: "Sharing our happiness,",
  signature: "Melvin",
  credits:
    'Music: "Canon in D Major" by Kevin MacLeod (incompetech.com), CC BY 3.0. Photo: "Bouquet of white roses" by Ruth Hartnup, CC BY 2.0. Other photos public domain / CC0 via Wikimedia Commons.'
};

export type Side = "groom" | "bride";

export interface StoryMilestone {
  num: string;
  date: string;
  title: string;
  text: string;
}

export interface FestivityEvent {
  id: string;
  name: string;
  dayDate: string;
  time: string;
  venue: string;
  color: string;
}

export interface WishItem {
  id: string;
  author: string;
  relation: string;
  message: string;
}

export const weddingData = {
  mantra: "॥ श्री गणेशाय नमः ॥",
  shubhVivah: "॥ शुभ विवाह ॥",
  haveliSign: "शादी का घर",
  bride: {
    first: "Kavya",
    full: "Kavya Rathore",
    parents: "Daughter of Mahendra Singh Rathore & Sunanda Rathore",
    familyName: "The Rathore Family",
    members: [
      { role: "FATHER", name: "Mahendra Singh Rathore" },
      { role: "MOTHER", name: "Sunanda Rathore" },
      { role: "SISTER", name: "Devika Rathore" },
    ],
    contact: { role: "BRIDE'S SISTER", name: "Devika Rathore", phone: "+91 98290 00001" },
  },
  groom: {
    first: "Rohan",
    full: "Rohan Malhotra",
    parents: "Son of Arvind Malhotra & Meenakshi Malhotra",
    familyName: "The Malhotra Family",
    members: [
      { role: "FATHER", name: "Arvind Malhotra" },
      { role: "MOTHER", name: "Meenakshi Malhotra" },
      { role: "BROTHER", name: "Kabir Malhotra" },
    ],
    contact: { role: "GROOM'S BROTHER", name: "Kabir Malhotra", phone: "+91 98290 00002" },
  },
  date: {
    day: "SUNDAY",
    month: "FEBRUARY",
    dayNum: "14",
    year: "2027",
    time: "7:00 PM onwards",
    muhurat: "MUHURAT 7:00 PM",
    dressCode: "Royal Heritage Attire",
    venueName: "Rajwada Heritage Haveli",
    venueAddress: "Rajwada Heritage Haveli, Amer Road, Jaipur",
    mapQuery: "Amer Road, Jaipur, Rajasthan",
  },
  hashtag: "#RohanWedsKavya",
  loveStory: [
    {
      num: "01",
      date: "OCTOBER 2020",
      title: "We First Met",
      text: "A rainy evening book launch in Jaipur — one shared umbrella and two hours of non-stop laughter.",
    },
    {
      num: "02",
      date: "MARCH 2022",
      title: "First Roadtrip",
      text: "A sunrise drive to Udaipur with masala chai stops at every highway dhaba along the way.",
    },
    {
      num: "03",
      date: "NOVEMBER 2025",
      title: "The Proposal",
      text: "Under glowing palace lanterns on a quiet rooftop in Jaipur with both families cheering.",
    },
  ] satisfies StoryMilestone[],
  events: [
    {
      id: "haldi",
      name: "Haldi",
      dayDate: "FRI, 12 FEBRUARY",
      time: "10:30 AM",
      venue: "Marigold Courtyard, Rajwada Haveli, Jaipur",
      color: "#E8A317",
    },
    {
      id: "mehndi",
      name: "Mehndi",
      dayDate: "FRI, 12 FEBRUARY",
      time: "4:30 PM",
      venue: "Gulab Bagh Lawn, Rajwada Haveli, Jaipur",
      color: "#2E6B4E",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      dayDate: "SAT, 13 FEBRUARY",
      time: "7:30 PM",
      venue: "Diwan-e-Khas Hall, Rajwada Haveli, Jaipur",
      color: "#7A1C2A",
    },
    {
      id: "reception",
      name: "Reception",
      dayDate: "MON, 15 FEBRUARY",
      time: "8:00 PM",
      venue: "Grand Ballroom, Rajwada Heritage Haveli",
      color: "#4A2B5E",
    },
  ] satisfies FestivityEvent[],
  initialWishes: [
    {
      id: "w1",
      author: "Nandini & Aarav",
      relation: "College Friends",
      message: "Wishing you both a lifetime of Jaipur sunsets, laughter, and endless adventures!",
    },
    {
      id: "w2",
      author: "Siddharth Malhotra",
      relation: "Groom's Cousin",
      message: "Counting down the days to dance at the Sangeet! Congratulations to both families.",
    },
    {
      id: "w3",
      author: "The Shekhawat Family",
      relation: "Family Friends",
      message: "May Lord Ganesha bless Kavya and Rohan with eternal joy and togetherness.",
    },
  ] satisfies WishItem[],
};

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
    first: "Priya",
    full: "Priya Sharma",
    parents: "Daughter of Rakesh Sharma & Sunita Sharma",
    familyName: "The Sharma Family",
    members: [
      { role: "FATHER", name: "Rakesh Sharma" },
      { role: "MOTHER", name: "Sunita Sharma" },
      { role: "SISTER", name: "Nisha Sharma" },
    ],
    contact: { role: "BRIDE'S SISTER", name: "Nisha Sharma", phone: "+91 91234 56789" },
  },
  groom: {
    first: "Rahul",
    full: "Rahul Verma",
    parents: "Son of Suresh Verma & Anita Verma",
    familyName: "The Verma Family",
    members: [
      { role: "FATHER", name: "Suresh Verma" },
      { role: "MOTHER", name: "Anita Verma" },
      { role: "BROTHER", name: "Rohan Verma" },
    ],
    contact: { role: "GROOM'S BROTHER", name: "Rohan Verma", phone: "+91 98765 43210" },
  },
  date: {
    day: "SUNDAY",
    month: "FEBRUARY",
    dayNum: "14",
    year: "2027",
    time: "7:00 PM onwards",
    muhurat: "MUHURAT 7:00 PM",
    dressCode: "Traditional Formal",
    venueName: "Shubh Vivah Banquet Hall",
    venueAddress: "Shubh Vivah Banquet Hall, MG Road, Gurugram",
    mapQuery: "MG Road, Gurugram, Haryana",
  },
  hashtag: "#RahulWedsPriya",
  loveStory: [
    {
      num: "01",
      date: "MARCH 2019",
      title: "We First Met",
      text: "A mutual friend's birthday party in Delhi — Rahul spilled chai on Priya's dupatta.",
    },
    {
      num: "02",
      date: "JUNE 2021",
      title: "First Trip Together",
      text: "A weekend in Manali that turned into a week — neither of us wanted to come back.",
    },
    {
      num: "03",
      date: "DECEMBER 2025",
      title: "The Proposal",
      text: "On a rooftop in Udaipur, under fairy lights, with both families secretly watching.",
    },
  ] satisfies StoryMilestone[],
  events: [
    {
      id: "haldi",
      name: "Haldi",
      dayDate: "THU, 11 FEBRUARY",
      time: "10:00 AM",
      venue: "Sharma Residence, B-12, Green Park, New Delhi",
      color: "#E8A317",
    },
    {
      id: "mehndi",
      name: "Mehndi",
      dayDate: "FRI, 12 FEBRUARY",
      time: "4:00 PM",
      venue: "The Grand Lawns, Sector 44, Gurugram",
      color: "#2E6B4E",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      dayDate: "SAT, 13 FEBRUARY",
      time: "7:00 PM",
      venue: "The Grand Lawns, Sector 44, Gurugram",
      color: "#7A1C2A",
    },
    {
      id: "reception",
      name: "Reception",
      dayDate: "MON, 15 FEBRUARY",
      time: "8:00 PM",
      venue: "Shubh Vivah Banquet Hall, MG Road, Gurugram",
      color: "#4A2B5E",
    },
  ] satisfies FestivityEvent[],
  initialWishes: [
    {
      id: "w1",
      author: "Anjali Mehta",
      relation: "Priya's College Friend",
      message: "Wishing you both a lifetime of chai dates, laughter, and endless love!",
    },
    {
      id: "w2",
      author: "Vikram Singh",
      relation: "Rahul's Cousin",
      message: "So excited to dance at the Sangeet! May your journey together be magical.",
    },
    {
      id: "w3",
      author: "The Kapoor Family",
      relation: "Family Friends",
      message: "Heartiest congratulations to both families on this auspicious union.",
    },
  ] satisfies WishItem[],
};

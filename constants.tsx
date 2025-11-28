import React from 'react';
import { BookOpen, Home, Users, Eye, Phone, Layout, GraduationCap } from 'lucide-react';
import { MenuItem, CampusInfo } from './types';

export const MENUS: MenuItem[] = [
  { title: 'Blogger', path: '/', icon: <Layout className="w-5 h-5" /> },
  { title: 'Home', path: '/home', icon: <Home className="w-5 h-5" />, subItems: ['Happiness Learning Growth', 'Sunrise Homeschooling', 'Our Missions', 'Our Responsibilities'] },
  { title: 'Academic', path: '/academic', icon: <GraduationCap className="w-5 h-5" />, subItems: ['Cambridge IGCSE Syllabus', 'Curriculum Activities', 'Calendar'] },
  { title: 'Admissions', path: '/admissions', icon: <BookOpen className="w-5 h-5" />, subItems: ['Enrollment - 5 Steps', 'Admissions', 'Campuses'] },
  { title: 'Vision', path: '/vision', icon: <Eye className="w-5 h-5" />, subItems: ['Development Vision', 'We\'re Hiring', 'Handbook'] },
  { title: 'About Us', path: '/about', icon: <Users className="w-5 h-5" />, subItems: ['Principal\'s Message', 'Chairman\'s Message', 'Founder\'s Message', 'About Sunrise'] },
  { title: 'Contacts', path: '/contacts', icon: <Phone className="w-5 h-5" /> },
];

export const KLANG_CAMPUS: CampusInfo = {
  name: "Klang Botanik Campus",
  contacts: [
    {
      phone: "012-425 1556",
      whatsapp: "012-3459770",
      whatsappName: "CARMEN",
      address: "No. 25-2nd Floor, Jalan Mahogani 5/Ks7, 41200 Klang, Selangor, Malaysia",
      facebook: "https://www.facebook.com/SunriseResourceCentre"
    }
  ]
};

export const RAWANG_CAMPUS: CampusInfo = {
  name: "Rawang Campus",
  contacts: [
    {
      phone: "012-425 1556",
      whatsapp: "016-6212504",
      whatsappName: "Ms. Yuva",
      address: "No. 32-2nd Floor, Jalan Bandar Rawang 12, Pusat Bandar Rawang, 48000 Rawang, Selangor, Malaysia",
      facebook: "https://www.facebook.com/SunriseRawang"
    },
    {
      phone: "012-425 1556",
      whatsapp: "012-425 1556",
      whatsappName: "CARMEN",
      address: "",
      facebook: ""
    }
  ]
};

export const DEFAULT_TEXTS: Record<string, string> = {
  "Happiness Learning Growth": "At Sunrise, we believe that happiness is the foundation of effective learning. Our holistic approach ensures that students not only excel academically but also grow emotionally and socially, fostering a lifelong love for knowledge.",
  "Sunrise Homeschooling": "Our homeschooling program offers a flexible yet structured environment tailored to individual learning styles. We empower parents and students with the resources needed to succeed outside the traditional classroom setting.",
  "Our Missions": "To provide high-quality education that nurtures creativity, critical thinking, and character development, preparing students to be responsible global citizens.",
  "Our responsibilities": "We are committed to creating a safe, inclusive, and inspiring learning environment where every student feels valued and supported in their educational journey.",
  "Cambridge IGCSE Syllabus": "We follow the globally recognized Cambridge IGCSE curriculum, offering a rigorous and comprehensive education that opens doors to universities worldwide.",
  "Curriculum Activities": "Beyond textbooks, our curriculum includes hands-on science labs, arts, sports, and coding classes to ensure a well-rounded development for every child.",
  "Calendar": "Our academic calendar is packed with exciting events, from science fairs and sports days to cultural celebrations and field trips.",
  "Enrollment - 5 Steps": "1. Inquiry  2. Campus Visit  3. Assessment  4. Interview  5. Registration. A simple, transparent process to welcome you to the Sunrise family.",
  "Admissions": "We welcome students from all backgrounds. Our admission team is here to guide you through every step of the process to ensure a smooth transition.",
  "Development Vision": "We envision Sunrise Education as a beacon of innovative learning, constantly evolving to meet the challenges of the 21st century.",
  "We're Hiring": "Passionate about education? Join our team of dedicated educators and staff. Check our latest openings and help us shape the future.",
  "Handbook": "Our student and parent handbook outlines our policies, values, and expectations, serving as a guide for a harmonious school community.",
  "Principal's Message": "Welcome to Sunrise! I am honored to lead a community where every child's potential is recognized and nurtured.",
  "Chairman's Message": "Our commitment to excellence drives everything we do. We are proud of the vibrant community we have built together.",
  "Founder's Message": "Sunrise started with a dream to make quality education accessible and joyful. Today, that dream is a reality thanks to our wonderful staff and families.",
  "About Sunrise": "Established with a passion for education, Sunrise Education has grown into a trusted institution known for its student-centered approach and academic excellence.",
};

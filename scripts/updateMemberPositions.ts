import { getCityCoordinates, getCityColor } from '../lib/cityConfig';

// This script updates member positions based on their cities
// Run this to regenerate members.ts with geographic positions

const members = [
  { id: "1", name: "Nikunj Jhaveri", city: "Mumbai", profession: "Founder and CEO, Systems Plus" },
  { id: "2", name: "Raj Mohan", city: "Bangalore", profession: "Founder Director, Sustainable Green Initiative" },
  { id: "3", name: "Ulhas Vairagkar", city: "Delhi", profession: "Former Director, T.I.M.E. Delhi-NCR" },
  { id: "4", name: "Murali Menon", city: "Singapore", profession: "Former Asia Head, Louis Dreyfus Company" },
  { id: "5", name: "Rahul Goyal", city: "San Francisco", profession: "Global Vice President, Globalization Partners" },
  { id: "6", name: "Parampreet Singh", city: "Gurgaon", profession: "Director, ChrysCapital" },
  { id: "7", name: "Suresh Rawat", city: "Mumbai", profession: "Past Assistant District Governor, Rotary International" },
  { id: "8", name: "Meera Patwardhan", city: "Mumbai", profession: "Former VP, J. Walter Thompson, India" },
  { id: "9", name: "Anamika Srivastava", city: "Bangalore", profession: "Founder and CEO, Devcons" },
  { id: "10", name: "Balbir Bora", city: "Pune", profession: "Director, Whitewater Solutions" },
  { id: "11", name: "Vishweshwar Mudigonda", city: "Hyderabad", profession: "Partner, Deloitte" },
  { id: "12", name: "Jaya Ramchandani", city: "Dubai", profession: "International Educator" },
  { id: "13", name: "Jaspreet Sethi", city: "Mumbai", profession: "Founder, Hattenoki" },
  { id: "14", name: "Prachi Joshi", city: "Bangalore", profession: "Museum-Tinkerer, Spatial Storyteller" },
  { id: "15", name: "Sahiti Pappu", city: "Ahmedabad", profession: "Associate Manager, Educational Initiatives" },
  { id: "16", name: "Shubham Mahadik", city: "Bangalore", profession: "Manager, Social Alpha" },
  { id: "17", name: "Prasanna Sundaram", city: "Chennai", profession: "Principal Founder, Augmented Understanding" },
  { id: "18", name: "Varun Goverdhan", city: "Boston", profession: "Product Manager, Ellevation Education" },
  { id: "19", name: "Harshita Agarwal", city: "Delhi", profession: "Partner, Toddler's Den" },
  { id: "20", name: "Aakriti Sethi", city: "Singapore", profession: "Consultant and Coach, Zonaar Global Inc" },
  { id: "21", name: "Pulkit Jain", city: "Bangalore", profession: "Business Head, CityMall" },
  { id: "22", name: "Pavani Pemmaraju", city: "Hyderabad", profession: "Program Specialist, TCS" },
  { id: "23", name: "Abhinav Prakash", city: "Singapore", profession: "Senior People Business Partner, Bolttech" },
  { id: "24", name: "Smitha S. Kumar", city: "Thimphu", profession: "Researcher, Druk Gyalpo's Institute" },
  { id: "25", name: "Akanksha Gulia", city: "Bangalore", profession: "Business & Growth, Samarth Care" },
  { id: "26", name: "Pranav Obhrai", city: "Mumbai", profession: "Partner, Atrium Angels" },
  { id: "27", name: "Vivek Agarwal", city: "San Jose", profession: "Staff Program Manager, ChargePoint" },
  { id: "28", name: "Narendra Joshi", city: "Berlin", profession: "Technical Lead, Vara" },
  { id: "29", name: "Nishant Singh", city: "New York", profession: "Vice President, Special Envoy for Business & Philanthropy" },
  { id: "30", name: "Shruti Gupta", city: "Tokyo", profession: "Masters Scholar, APU" },
  { id: "31", name: "Trupti Saraiya", city: "Pune", profession: "Founder, In Me – Life Skills and Arts Based Therapy" },
  { id: "32", name: "Eshwar Bandi", city: "Hyderabad", profession: "Founder, Inqui-Lab Foundation" },
  { id: "33", name: "Lalita Shankar", city: "London", profession: "Regional Director, Howard Delafield International" },
  { id: "34", name: "Pratiksha", city: "Bangalore", profession: "Project Lead, Central Square Foundation" },
  { id: "35", name: "Prakash Gudnavar", city: "Bangalore", profession: "Founder, BeMe School" },
  { id: "36", name: "Narayani Shreedevi", city: "Boston", profession: "MPA/ID, Harvard Kennedy School" },
  { id: "37", name: "Nishant Chawla", city: "Delhi", profession: "Founder & CEO, Let's Unbound" },
  { id: "38", name: "Avni Vij", city: "Bangalore", profession: "Head, Professional Development, Ekya Schools" },
  { id: "39", name: "Vignesh Balasubramanian", city: "Bangalore", profession: "Sales Operations, Testsigma" },
  { id: "40", name: "Sindhuri Ananth", city: "Chennai", profession: "Co-founder, SPOT" },
  { id: "41", name: "Shreedevi Ananthakrishnan", city: "Muscat", profession: "SAP Specialist, North Oil Company" },
  { id: "42", name: "Mukul Sharma", city: "Mumbai", profession: "Partner, Cyril Amarchand Mangaldas" },
  { id: "43", name: "Madhubala Gadde", city: "San Jose", profession: "Engineering Product Manager, Cisco" },
  { id: "44", name: "Kovid Bhaduri", city: "Bangalore", profession: "Consultant, OpenEd.co" },
  { id: "45", name: "Neha Reddy", city: "Cambridge", profession: "MBA Scholar, University of Cambridge" },
  { id: "46", name: "Soumya Revankar", city: "Bangalore", profession: "Sri Kumaran Children's Home" },
  { id: "47", name: "Mohit Harbola", city: "Bangalore", profession: "General Manager, ITC Infotech" },
  { id: "48", name: "M. Ananthakrishnan", city: "Dubai", profession: "Managing Director, TÜV Rheinland Middle East" },
  { id: "49", name: "Anoop Erakkil", city: "Bangalore", profession: "Pedagogy & Program Design, Shiksharth" },
  { id: "50", name: "Akash Raut", city: "Mumbai", profession: "Head Academic Advisor, Cambridge International" },
  { id: "51", name: "Sridhar Ganapathy", city: "Bangalore", profession: "Principal, Technology and Innovation at Artha" },
  { id: "52", name: "Anuradha Ganesan", city: "Bangalore", profession: "Ex-Sr. Manager, One Billion Lives Foundation" },
  { id: "53", name: "Vinit Ghelani", city: "Bangalore", profession: "Founder, Zupit" },
];

// Count members per city to create slight offsets
const cityMemberCounts: Record<string, number> = {};
const cityOffsets: Record<string, number> = {};

members.forEach(member => {
  cityMemberCounts[member.city] = (cityMemberCounts[member.city] || 0) + 1;
});

members.forEach(member => {
  const baseCoords = getCityCoordinates(member.city);
  const offset = cityOffsets[member.city] || 0;
  const count = cityMemberCounts[member.city];

  // Create a slight offset for members in the same city
  const angle = (offset / count) * 2 * Math.PI;
  const radius = Math.min(2, count * 0.3); // Small radius based on count

  const x = baseCoords.x + Math.cos(angle) * radius;
  const y = baseCoords.y + Math.sin(angle) * radius;

  console.log(`  "${member.city}": { x: ${x.toFixed(1)}, y: ${y.toFixed(1)} }, // ${member.name}`);

  cityOffsets[member.city] = offset + 1;
});

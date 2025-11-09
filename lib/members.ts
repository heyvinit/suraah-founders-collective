import { getCityCoordinates, getCityColor } from './cityConfig';

export interface Member {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  intro: string;
  profession: string;
  interests: string[];
  color: string;
  x: number; // position on grid (0-100)
  y: number; // position on grid (0-100)
  photo: string;
  email?: string;
  whatsapp?: string;
}

export const members: Member[] = [
  {
    id: "1",
    name: "Nikunj Jhaveri",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Leading enterprise technology solutions with a vision for digital transformation.",
    profession: "Founder and CEO, Systems Plus",
    interests: ["Enterprise Tech", "Innovation", "Leadership", "Digital Transformation", "Business Strategy"],
    color: getCityColor("Mumbai"),
    x: 66.5,
    y: 52.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NikunjJhaveri"
  },
  {
    id: "2",
    name: "Raj Mohan",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Championing sustainability and green initiatives for a better tomorrow.",
    profession: "Founder Director, Sustainable Green Initiative",
    interests: ["Sustainability", "Environment", "Green Energy", "Climate Action", "Social Impact"],
    color: getCityColor("Bangalore"),
    x: 68.3,
    y: 56.7,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=RajMohan"
  },
  {
    id: "3",
    name: "Ulhas Vairagkar",
    location: "Delhi, India",
    city: "Delhi",
    country: "India",
    intro: "Passionate about education and nurturing future leaders through innovative learning.",
    profession: "Former Director, T.I.M.E. Delhi-NCR",
    interests: ["Education", "Mentorship", "Leadership", "Test Prep", "Student Development"],
    color: getCityColor("Delhi"),
    x: 68.9,
    y: 46.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=UlhasVairagkar"
  },
  {
    id: "4",
    name: "Murali Menon",
    location: "Singapore",
    city: "Singapore",
    country: "Singapore",
    intro: "Global commodities expert with decades of experience in Asian markets.",
    profession: "Former Asia Head, Louis Dreyfus Company",
    interests: ["Commodities Trading", "Global Markets", "Business Strategy", "Asia Pacific", "Agriculture"],
    color: getCityColor("Singapore"),
    x: 78.6,
    y: 62.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=MuraliMenon"
  },
  {
    id: "5",
    name: "Rahul Goyal",
    location: "San Francisco, USA",
    city: "San Francisco",
    country: "USA",
    intro: "Driving global expansion strategies and building bridges across continents.",
    profession: "Global Vice President, Globalization Partners",
    interests: ["Global Business", "HR Tech", "International Markets", "Remote Work", "Expansion Strategy"],
    color: getCityColor("San Francisco"),
    x: 12.7,
    y: 42.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=RahulGoyal"
  },
  {
    id: "6",
    name: "Parampreet Singh",
    location: "Gurgaon, India",
    city: "Gurgaon",
    country: "India",
    intro: "Investing in tomorrow's innovations and scaling businesses to new heights.",
    profession: "Director, ChrysCapital",
    interests: ["Venture Capital", "Private Equity", "Startups", "Investment Strategy", "Entrepreneurship"],
    color: getCityColor("Gurgaon"),
    x: 68.4,
    y: 47.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=ParampreetSingh"
  },
  {
    id: "7",
    name: "Suresh Rawat",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Dedicated to community service and creating positive social impact through Rotary.",
    profession: "Past Assistant District Governor, Rotary International",
    interests: ["Social Service", "Community Building", "Leadership", "Philanthropy", "Networking"],
    color: getCityColor("Mumbai"),
    x: 65.2,
    y: 51.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SureshRawat"
  },
  {
    id: "8",
    name: "Meera Patwardhan",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Creative strategist with a rich legacy in advertising and brand building.",
    profession: "Former VP, J. Walter Thompson, India",
    interests: ["Advertising", "Brand Strategy", "Marketing", "Creativity", "Communication"],
    color: getCityColor("Mumbai"),
    x: 67.1,
    y: 52.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=MeeraPatwardhan"
  },
  {
    id: "9",
    name: "Anamika Srivastava",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Building innovative development solutions and empowering teams to excel.",
    profession: "Founder and CEO, Devcons",
    interests: ["Software Development", "Entrepreneurship", "Team Building", "Technology", "Innovation"],
    color: getCityColor("Bangalore"),
    x: 67.4,
    y: 55.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnamikaSrivastava"
  },
  {
    id: "10",
    name: "Balbir Bora",
    location: "Pune, India",
    city: "Pune",
    country: "India",
    intro: "Strategic consultant driving digital transformation for enterprises.",
    profession: "Director, Whitewater Solutions",
    interests: ["Consulting", "Digital Strategy", "Business Transformation", "Enterprise Solutions", "Innovation"],
    color: getCityColor("Pune"),
    x: 66.8,
    y: 54.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=BalbirBora"
  },
  {
    id: "11",
    name: "Vishweshwar Mudigonda",
    location: "Hyderabad, India",
    city: "Hyderabad",
    country: "India",
    intro: "Consulting expert helping organizations navigate complex business challenges.",
    profession: "Partner, Deloitte",
    interests: ["Management Consulting", "Strategy", "Analytics", "Business Advisory", "Digital"],
    color: getCityColor("Hyderabad"),
    x: 69.7,
    y: 54.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=VishweshwarMudigonda"
  },
  {
    id: "12",
    name: "Jaya Ramchandani",
    location: "Dubai, UAE",
    city: "Dubai",
    country: "UAE",
    intro: "Shaping young minds through global education experiences and innovative pedagogy.",
    profession: "International Educator",
    interests: ["Education", "International Schools", "Curriculum Design", "Student Development", "Global Learning"],
    color: getCityColor("Dubai"),
    x: 58.9,
    y: 48.7,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=JayaRamchandani"
  },
  {
    id: "13",
    name: "Jaspreet Sethi",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Entrepreneur passionate about creating unique experiences and innovative solutions.",
    profession: "Founder, Hattenoki",
    interests: ["Entrepreneurship", "Innovation", "Design Thinking", "Business Development", "Startups"],
    color: getCityColor("Mumbai"),
    x: 66.3,
    y: 53.1,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=JaspreetSethi"
  },
  {
    id: "14",
    name: "Prachi Joshi",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Crafting immersive experiences through spatial storytelling and museum innovation.",
    profession: "Museum-Tinkerer, Spatial Storyteller",
    interests: ["Museums", "Storytelling", "Spatial Design", "Culture", "Art"],
    color: getCityColor("Bangalore"),
    x: 69.1,
    y: 56.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PrachiJoshi"
  },
  {
    id: "15",
    name: "Sahiti Pappu",
    location: "Ahmedabad, India",
    city: "Ahmedabad",
    country: "India",
    intro: "Driving educational innovation and creating impactful learning experiences.",
    profession: "Associate Manager, Educational Initiatives",
    interests: ["Education", "Learning Design", "Innovation", "Assessment", "EdTech"],
    color: getCityColor("Ahmedabad"),
    x: 65.8,
    y: 50.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SahitiPappu"
  },
  {
    id: "16",
    name: "Shubham Mahadik",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Catalyzing social innovation and supporting startups that create meaningful impact.",
    profession: "Manager, Social Alpha",
    interests: ["Social Innovation", "Impact Investing", "Startups", "Science & Tech", "Sustainability"],
    color: getCityColor("Bangalore"),
    x: 67.8,
    y: 57.2,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShubhamMahadik"
  },
  {
    id: "17",
    name: "Prasanna Sundaram",
    location: "Chennai, India",
    city: "Chennai",
    country: "India",
    intro: "Exploring augmented reality and pushing the boundaries of human understanding.",
    profession: "Principal Founder, Augmented Understanding",
    interests: ["Augmented Reality", "Innovation", "Technology", "Learning", "Human-Computer Interaction"],
    color: getCityColor("Chennai"),
    x: 70.6,
    y: 56.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PrasannaSundaram"
  },
  {
    id: "18",
    name: "Varun Goverdhan",
    location: "Boston, USA",
    city: "Boston",
    country: "USA",
    intro: "Building products that empower educators and improve student outcomes.",
    profession: "Product Manager, Ellevation Education",
    interests: ["EdTech", "Product Management", "Education", "English Learners", "Data Analytics"],
    color: getCityColor("Boston"),
    x: 22.5,
    y: 38.7,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=VarunGoverdhan"
  },
  {
    id: "19",
    name: "Harshita Agarwal",
    location: "Delhi, India",
    city: "Delhi",
    country: "India",
    intro: "Creating nurturing environments for early childhood development and learning.",
    profession: "Partner, Toddler's Den",
    interests: ["Early Childhood Education", "Child Development", "Entrepreneurship", "Parenting", "Learning"],
    color: getCityColor("Delhi"),
    x: 67.3,
    y: 45.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=HarshitaAgarwal"
  },
  {
    id: "20",
    name: "Aakriti Sethi",
    location: "Singapore",
    city: "Singapore",
    country: "Singapore",
    intro: "Empowering professionals through coaching and strategic career guidance.",
    profession: "Consultant and Coach, Zonaar Global Inc",
    interests: ["Career Coaching", "Professional Development", "Leadership", "Consulting", "Mentorship"],
    color: getCityColor("Singapore"),
    x: 77.2,
    y: 61.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AakritiSethi"
  },
  {
    id: "21",
    name: "Pulkit Jain",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Leading business growth in community commerce and transforming retail.",
    profession: "Business Head, CityMall",
    interests: ["E-commerce", "Retail", "Business Strategy", "Community Commerce", "Growth"],
    color: getCityColor("Bangalore"),
    x: 69.5,
    y: 55.9,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PulkitJain"
  },
  {
    id: "22",
    name: "Pavani Pemmaraju",
    location: "Hyderabad, India",
    city: "Hyderabad",
    country: "India",
    intro: "Designing and implementing impactful programs for organizational excellence.",
    profession: "Program Specialist, TCS",
    interests: ["Program Management", "Technology", "Innovation", "Process Excellence", "Training"],
    color: getCityColor("Hyderabad"),
    x: 68.4,
    y: 53.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PavaniPemmaraju"
  },
  {
    id: "23",
    name: "Abhinav Prakash",
    location: "Singapore",
    city: "Singapore",
    country: "Singapore",
    intro: "Building high-performing teams and fostering people-centric organizational culture.",
    profession: "Senior People Business Partner, Bolttech",
    interests: ["Human Resources", "People Management", "Organizational Culture", "Talent Development", "Leadership"],
    color: getCityColor("Singapore"),
    x: 79.3,
    y: 62.9,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AbhinavPrakash"
  },
  {
    id: "24",
    name: "Smitha S. Kumar",
    location: "Thimphu, Bhutan",
    city: "Thimphu",
    country: "Bhutan",
    intro: "Researching sustainable development and policy innovation in the Himalayas.",
    profession: "Researcher, Druk Gyalpo's Institute",
    interests: ["Research", "Policy", "Sustainable Development", "Bhutan", "Gross National Happiness"],
    color: getCityColor("Thimphu"),
    x: 72.6,
    y: 48.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SmithaKumar"
  },
  {
    id: "25",
    name: "Akanksha Gulia",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Scaling healthcare solutions and driving business growth with social impact.",
    profession: "Business & Growth, Samarth Care",
    interests: ["Healthcare", "Business Development", "Social Impact", "Growth Strategy", "Elder Care"],
    color: getCityColor("Bangalore"),
    x: 66.9,
    y: 57.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AkankshaGulia"
  },
  {
    id: "26",
    name: "Pranav Obhrai",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Angel investor backing promising startups and fostering innovation ecosystems.",
    profession: "Partner, Atrium Angels",
    interests: ["Angel Investing", "Startups", "Venture Capital", "Entrepreneurship", "Mentorship"],
    color: getCityColor("Mumbai"),
    x: 65.6,
    y: 52.2,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PranavObhrai"
  },
  {
    id: "27",
    name: "Vivek Agarwal",
    location: "San Jose, USA",
    city: "San Jose",
    country: "USA",
    intro: "Leading programs in EV infrastructure and sustainable transportation solutions.",
    profession: "Staff Program Manager, ChargePoint",
    interests: ["Electric Vehicles", "Sustainability", "Program Management", "Clean Energy", "Technology"],
    color: getCityColor("San Jose"),
    x: 12.8,
    y: 44.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=VivekAgarwal"
  },
  {
    id: "28",
    name: "Narendra Joshi",
    location: "Berlin, Germany",
    city: "Berlin",
    country: "Germany",
    intro: "Building cutting-edge blockchain solutions and leading technical innovation.",
    profession: "Technical Lead, Vara",
    interests: ["Blockchain", "Web3", "Decentralization", "Technology", "Innovation"],
    color: getCityColor("Berlin"),
    x: 52.7,
    y: 30.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NarendraJoshi"
  },
  {
    id: "29",
    name: "Nishant Singh",
    location: "New York, USA",
    city: "New York",
    country: "USA",
    intro: "Bridging business and philanthropy to create sustainable social impact.",
    profession: "Vice President, Special Envoy for Business & Philanthropy",
    interests: ["Philanthropy", "Social Impact", "Business Strategy", "CSR", "Global Development"],
    color: getCityColor("New York"),
    x: 23.6,
    y: 40.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NishantSingh"
  },
  {
    id: "30",
    name: "Shruti Gupta",
    location: "Tokyo, Japan",
    city: "Tokyo",
    country: "Japan",
    intro: "Pursuing advanced studies in international relations and Asian policy.",
    profession: "Masters Scholar, APU",
    interests: ["International Relations", "Policy", "Asia Pacific", "Research", "Global Affairs"],
    color: getCityColor("Tokyo"),
    x: 88.4,
    y: 42.7,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShrutiGupta"
  },
  {
    id: "31",
    name: "Trupti Saraiya",
    location: "Pune, India",
    city: "Pune",
    country: "India",
    intro: "Transforming lives through arts-based therapy and life skills development.",
    profession: "Founder, In Me – Life Skills and Arts Based Therapy",
    interests: ["Therapy", "Art", "Mental Health", "Life Skills", "Well-being"],
    color: getCityColor("Pune"),
    x: 65.3,
    y: 53.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=TruptiSaraiya"
  },
  {
    id: "32",
    name: "Eshwar Bandi",
    location: "Hyderabad, India",
    city: "Hyderabad",
    country: "India",
    intro: "Fostering innovation and entrepreneurship through community-driven initiatives.",
    profession: "Founder, Inqui-Lab Foundation",
    interests: ["Social Innovation", "Entrepreneurship", "Community Building", "Education", "Youth Development"],
    color: getCityColor("Hyderabad"),
    x: 70.2,
    y: 54.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=EshwarBandi"
  },
  {
    id: "33",
    name: "Lalita Shankar",
    location: "London, UK",
    city: "London",
    country: "UK",
    intro: "Leading international business development and strategic partnerships.",
    profession: "Regional Director, Howard Delafield International",
    interests: ["International Business", "Strategy", "Partnerships", "Global Markets", "Leadership"],
    color: getCityColor("London"),
    x: 48.7,
    y: 28.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=LalitaShankar"
  },
  {
    id: "34",
    name: "Pratiksha",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Driving educational reform and systemic change in public education.",
    profession: "Project Lead, Central Square Foundation",
    interests: ["Education Reform", "Public Policy", "System Change", "Education", "Social Impact"],
    color: getCityColor("Bangalore"),
    x: 68.6,
    y: 54.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pratiksha"
  },
  {
    id: "35",
    name: "Prakash Gudnavar",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Pioneering alternative education models that nurture holistic development.",
    profession: "Founder, BeMe School",
    interests: ["Alternative Education", "Child Development", "Innovation", "Entrepreneurship", "Learning"],
    color: getCityColor("Bangalore"),
    x: 67.1,
    y: 56.9,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=PrakashGudnavar"
  },
  {
    id: "36",
    name: "Narayani Shreedevi",
    location: "Boston, USA",
    city: "Boston",
    country: "USA",
    intro: "Pursuing advanced studies in international development at Harvard Kennedy School.",
    profession: "MPA/ID, Harvard Kennedy School",
    interests: ["International Development", "Public Policy", "Economics", "Research", "Global Affairs"],
    color: getCityColor("Boston"),
    x: 21.8,
    y: 37.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NarayaniShree"
  },
  {
    id: "37",
    name: "Nishant Chawla",
    location: "Delhi, India",
    city: "Delhi",
    country: "India",
    intro: "Empowering young minds to explore, discover, and unleash their potential.",
    profession: "Founder & CEO, Let's Unbound",
    interests: ["Education", "Youth Development", "Entrepreneurship", "Innovation", "Experiential Learning"],
    color: getCityColor("Delhi"),
    x: 69.2,
    y: 46.9,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NishantChawla"
  },
  {
    id: "38",
    name: "Avni Vij",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Leading professional development initiatives for educators and school leaders.",
    profession: "Head, Professional Development, Ekya Schools",
    interests: ["Teacher Training", "Professional Development", "Education", "Leadership", "School Improvement"],
    color: getCityColor("Bangalore"),
    x: 66.5,
    y: 55.1,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AvniVij"
  },
  {
    id: "39",
    name: "Vignesh Balasubramanian",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Optimizing sales operations and driving revenue growth in tech.",
    profession: "Sales Operations, Testsigma",
    interests: ["SaaS", "Sales Operations", "Revenue Growth", "Technology", "Automation"],
    color: getCityColor("Bangalore"),
    x: 69.8,
    y: 56.2,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=VigneshBala"
  },
  {
    id: "40",
    name: "Sindhuri Ananth",
    location: "Chennai, India",
    city: "Chennai",
    country: "India",
    intro: "Building innovative solutions and creating impactful ventures from the ground up.",
    profession: "Co-founder, SPOT",
    interests: ["Entrepreneurship", "Startups", "Innovation", "Product Development", "Social Impact"],
    color: getCityColor("Chennai"),
    x: 71.3,
    y: 56.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SindhuriAnanth"
  },
  {
    id: "41",
    name: "Shreedevi Ananthakrishnan",
    location: "Muscat, Oman",
    city: "Muscat",
    country: "Oman",
    intro: "Driving enterprise technology solutions in the Middle East oil and gas sector.",
    profession: "SAP Specialist, North Oil Company",
    interests: ["SAP", "Enterprise Software", "Oil & Gas", "Technology", "Digital Transformation"],
    color: getCityColor("Muscat"),
    x: 60.4,
    y: 50.8,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShreedeviAnanth"
  },
  {
    id: "42",
    name: "Mukul Sharma",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Leading corporate law practice and advising on complex business transactions.",
    profession: "Partner, Cyril Amarchand Mangaldas",
    interests: ["Corporate Law", "M&A", "Legal Strategy", "Business Advisory", "Litigation"],
    color: getCityColor("Mumbai"),
    x: 67.4,
    y: 51.9,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=MukulSharma"
  },
  {
    id: "43",
    name: "Madhubala Gadde",
    location: "San Jose, USA",
    city: "San Jose",
    country: "USA",
    intro: "Building innovative networking products and leading engineering teams at scale.",
    profession: "Engineering Product Manager, Cisco",
    interests: ["Product Management", "Networking", "Cloud", "Technology", "Innovation"],
    color: getCityColor("San Jose"),
    x: 11.4,
    y: 43.2,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=MadhubalaGadde"
  },
  {
    id: "44",
    name: "Kovid Bhaduri",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Consulting on open education initiatives and democratizing learning resources.",
    profession: "Consultant, OpenEd.co",
    interests: ["Open Education", "EdTech", "OER", "Learning Design", "Educational Access"],
    color: getCityColor("Bangalore"),
    x: 68.9,
    y: 57.4,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=KovidBhaduri"
  },
  {
    id: "45",
    name: "Neha Reddy",
    location: "Cambridge, UK",
    city: "Cambridge",
    country: "UK",
    intro: "Pursuing MBA at Cambridge, passionate about sustainable business and impact.",
    profession: "MBA Scholar, University of Cambridge",
    interests: ["Business Strategy", "Sustainability", "Social Entrepreneurship", "Innovation", "Leadership"],
    color: getCityColor("Cambridge"),
    x: 48.3,
    y: 27.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=NehaReddy"
  },
  {
    id: "46",
    name: "Soumya Revankar",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Nurturing young learners and creating joyful educational experiences.",
    profession: "Sri Kumaran Children's Home",
    interests: ["Early Education", "Child Development", "Teaching", "Learning", "Creativity"],
    color: getCityColor("Bangalore"),
    x: 70.1,
    y: 56.1,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SoumyaRevankar"
  },
  {
    id: "47",
    name: "Mohit Harbola",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Leading technology initiatives and driving digital transformation in enterprises.",
    profession: "General Manager, ITC Infotech",
    interests: ["Technology", "Digital Transformation", "IT Services", "Innovation", "Leadership"],
    color: getCityColor("Bangalore"),
    x: 67.6,
    y: 55.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=MohitHarbola"
  },
  {
    id: "48",
    name: "M. Ananthakrishnan",
    location: "Dubai, UAE",
    city: "Dubai",
    country: "UAE",
    intro: "Leading quality and compliance initiatives across the Middle East region.",
    profession: "Managing Director, TÜV Rheinland Middle East",
    interests: ["Quality Management", "Compliance", "Certification", "Middle East", "Business Development"],
    color: getCityColor("Dubai"),
    x: 57.3,
    y: 47.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananthakrishnan"
  },
  {
    id: "49",
    name: "Anoop Erakkil",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Designing innovative pedagogy and creating transformative learning programs.",
    profession: "Pedagogy & Program Design, Shiksharth",
    interests: ["Pedagogy", "Curriculum Design", "Education", "Learning Science", "Teacher Development"],
    color: getCityColor("Bangalore"),
    x: 66.2,
    y: 54.5,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnoopErakkil"
  },
  {
    id: "50",
    name: "Akash Raut",
    location: "Mumbai, India",
    city: "Mumbai",
    country: "India",
    intro: "Guiding academic excellence and supporting schools in delivering world-class education.",
    profession: "Head Academic Advisor, Cambridge International",
    interests: ["International Education", "Curriculum", "Academic Excellence", "Assessment", "School Leadership"],
    color: getCityColor("Mumbai"),
    x: 64.9,
    y: 53.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AkashRaut"
  },
  {
    id: "51",
    name: "Sridhar Ganapathy",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Driving technology innovation and building cutting-edge financial solutions.",
    profession: "Principal, Technology and Innovation at Artha",
    interests: ["Fintech", "Technology", "Innovation", "Financial Inclusion", "Product Development"],
    color: getCityColor("Bangalore"),
    x: 69.4,
    y: 57.6,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=SridharGanapathy"
  },
  {
    id: "52",
    name: "Anuradha Ganesan",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Passionate about scaling social impact and improving lives through strategic initiatives.",
    profession: "Ex-Sr. Manager, One Billion Lives Foundation",
    interests: ["Social Impact", "Development", "Strategy", "Philanthropy", "Sustainability"],
    color: getCityColor("Bangalore"),
    x: 68.1,
    y: 54.3,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnuradhaGanesan"
  },
  {
    id: "53",
    name: "Vinit Ghelani",
    location: "Bangalore, India",
    city: "Bangalore",
    country: "India",
    intro: "Building innovative tech solutions and fostering entrepreneurial communities.",
    profession: "Founder, Zupit",
    interests: ["Entrepreneurship", "Technology", "Startups", "Innovation", "Community Building"],
    color: getCityColor("Bangalore"),
    x: 66.7,
    y: 58.2,
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=VinitGhelani"
  }
];

export function findSimilarMembers(currentMember: Member, allMembers: Member[]): Member[] {
  const similar: Array<{ member: Member; score: number }> = [];

  allMembers.forEach((member) => {
    if (member.id === currentMember.id) return;

    let score = 0;

    // Same city = high similarity
    if (member.city === currentMember.city) {
      score += 10;
    }

    // Shared interests
    const sharedInterests = member.interests.filter((interest) =>
      currentMember.interests.includes(interest)
    );
    score += sharedInterests.length * 3;

    if (score > 0) {
      similar.push({ member, score });
    }
  });

  // Sort by score and return top 3
  return similar
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.member);
}

/* PTU CSE 2024-25 curriculum catalogue. Shared static data: every visitor gets the same subjects. */
const PTU_CURRICULUM = {
  programme: 'B.Tech. Computer Science and Engineering', regulation: '2024-25',
  semesters: [
    {number:1,courses:[
      ['MAUC101','Mathematics I',4,'BSC'],['CSUC103','Fundamentals of Computer Organization',4,'PCC'],['CYUC101','Chemistry',3,'BSC'],['CSUC101','Programming for Problem Solving',2,'ESC'],['HSUA101','English for Communication',2,'AEC'],['GEUS102','Basic Engineering Skills Laboratory - II',3,'SEC'],['GEUV102','Essence of Indian Traditional Knowledge',1,'VAC'],['CYUC102','Chemistry Laboratory',1,'BSC'],['CSUC102','Computer Programming Laboratory',1,'ESC']]},
    {number:2,courses:[
      ['MAUC102','Mathematics II',4,'BSC'],['CSUC104','Software Engineering',4,'PCC'],['PHUC101','Physics',3,'BSC'],['MEUC101','Engineering Graphics',3,'ESC'],['HSUA102','Professional English',2,'AEC'],['GEUS102','Basic Engineering Skills Laboratory - I',3,'SEC'],['GEUV101','NSS, Yoga and Health',1,'VAC'],['PHUC102','Physics Laboratory',1,'BSC']]},
    {number:3,courses:[
      ['CSUC105','Operating Systems',3,'PCC'],['CSUC106','Data Structures',4,'PCC'],['CSUC107','Python Programming',3,'PCC'],['ECUC130','Fundamentals of VLSI System',4,'ESC'],['HSUA103','Entrepreneurship',2,'AEC'],['GEUV104','Universal Human Values',1,'VAC'],['CSUC108','Operating Systems Laboratory',1.5,'PCC'],['CSUC109','Data Structures Laboratory',1.5,'PCC'],['ECUC131','VLSI System Laboratory',1.5,'ESC']]},
    {number:4,courses:[
      ['MAUC103','Probability and Statistics',4,'BSC'],['CSUC110','Design and Analysis of Algorithms',3,'PCC'],['CSUC111','Database Systems',3,'PCC'],['CSUC112','Object-Oriented Programming Languages',3,'PCC'],['HSUA104','Foreign Language',2,'AEC','choice-language'],['HSUA106','Design Thinking',2,'AEC','choice-language'],['GEUV103','Environmental Education',1,'VAC'],['CSUC113','Design and Analysis of Algorithms Laboratory',1.5,'PCC'],['CSUC114','Database Systems Laboratory',1.5,'PCC'],['CSUC115','Object-Oriented Programming Languages Laboratory',1.5,'PCC'],['MTUI105','Automotive Electronics',3,'ANC'],['CSUH101','Advanced Data Structures and Algorithms',4,'HNC']]},
    {number:5,courses:[
      ['CSUC116','Computer Networks',3,'PCC'],['CSUC117','Microprocessors and Microcontrollers',3,'PCC'],['CSUC118','Mobile Application Development',3,'PCC'],['HSUA105','Industrial Economics and Management',2,'AEC'],['CSUEXXX','Professional Elective I (choose one below)',4,'PEC','elective-1'],['CSUC119','Computer Networks Laboratory',1.5,'PCC'],['CSUC120','Microprocessors and Microcontrollers Laboratory',1.5,'PCC'],['CSUC121','Mobile Application Laboratory',1.5,'PCC'],['EEUI105','Soft Computing Techniques',3,'ANC'],['CSUH102','Human Machine Interaction',4,'HNC']]},
    {number:6,courses:[
      ['CSUC122','Artificial Intelligence and Machine Learning',3,'PCC'],['CSUC123','Full Stack Development',3,'PCC'],['CSUC124','Principles of Cyber Security',3,'PCC'],['CSUCXXX','Professional Elective II (choose one below)',4,'PEC','elective-2'],['CSUC125','Artificial Intelligence and Machine Learning Laboratory',1.5,'PCC'],['CSUC126','Full Stack Development Laboratory',1.5,'PCC'],['CSUC127','Security Tools Laboratory',1.5,'PCC'],['CSUC128','Internship',2,'PCC'],['EIUI105','Electronic Design and Fabrication',3,'ANC'],['CSUH103','Quantum Algorithms and Cryptography',4,'HNC']]},
    {number:7,courses:[
      ['CSUC129','Deep Learning',4,'PCC'],['CSUC130','High Performance Computing',3,'PCC'],['CSUC131','Automata Theory and Compiler Design',4,'PCC'],['CSUCXXX','Professional Elective III (choose one below)',4,'PEC','elective-3'],['CSUC132','Mini project',2,'PCC'],['CSUC133','Comprehensive viva',1,'PCC'],['CSUC134','Deep Learning Laboratory',1.5,'PCC'],['CSUC135','High Performance Computing Laboratory',1.5,'PCC'],['ECUI105','Wireless Communications Technologies',3,'ANC'],['CSUH104','Next Generation Artificial Intelligence',4,'HNC']]},
    {number:8,courses:[['CSUC136','Project Work',8,'PCC'],['CSUH05','Seminar',2,'HNC']]}
  ],
  electives: {
    'elective-1':[['CSUE101','Platform Technologies'],['CSUE102','Cloud and Fog Computing'],['CSUE103','Digital Image Processing'],['CSUE104','Data Warehousing and Data Mining'],['CSUE105','Software Design and Testing'],['CSUE106','Internet of Things and Applications']],
    'elective-2':[['CSUE107','DevOps Principles and Practices'],['CSUE108','Data Science and Analytics'],['CSUE109','Cryptography and Network Security'],['CSUE110','Blockchain Technologies'],['CSUE111','Natural Language Processing'],['CSUE112','Recommendation Systems']],
    'elective-3':[['CSUE113','Social Network Analytics'],['CSUE114','Advanced Software Design'],['CSUE115','Next Generation Computing'],['CSUE116','Digital Forensic'],['CSUE117','Bio-Inspired Computing'],['CSUE118','Generative AI']]
  },
  grades:[['O','Outstanding',10,'91–100'],['A+','Excellent',9,'81–90'],['A','Very Good',8,'71–80'],['B+','Good',7,'61–70'],['B','Average',6,'56–60'],['C','Pass (satisfactory)',5,'50–55'],['F','Fail',0,'Below 50'],['Ab','Absent',0,'Absent for examination'],['W','Withdrawal',0,'Withdrawal from examination']]
};

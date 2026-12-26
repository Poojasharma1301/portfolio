// All content lives here. Certificate images: assets/certs (i = internships, c = courses).
const skills = {
 "Data and BI": ["SQL","Power BI","Microsoft Excel","Statistics","Data Analysis","Data Cleaning","Exploratory Data Analysis","Data Visualization","Business Intelligence"],
 "Data science and AI": ["Data Science","Machine Learning","Deep Learning","NLP","Generative AI","OpenCV"],
 "Programming and web": ["Python","Flask","HTML","CSS","Bootstrap"],
 "Soft skills": ["Teamwork","Communication","Decision making","Leadership","Fast learner"]
};
const ML="Data science and machine learning", DL="Deep learning", WEB="Web and data engineering", BIZ="Business, writing and community";
// [id, track, role, company, dates, points, certificate pages]
const internships = [
 ["grroom",ML,"Machine Learning Intern","Grroom","14 Dec 2021 – 14 Feb 2022",["Handled model training, accuracy analysis and data verification.","Worked to daily delivery targets, six days a week.","Recommended by the founder for attitude, productivity and consistency."],[4,5,6]],
 ["suvidha",ML,"Machine Learning Intern","Suvidha Foundation","4 Jan – 4 Feb 2022",["Recommended as a hardworking, dependable and communicative intern.","Worked with minimal supervision."],[14]],
 ["ten",ML,"Machine Learning Associate","The Entrepreneurship Network","1 Nov 2021 – 31 Jan 2022",["Member of the Machine Learning team.","Received a strong recommendation for organisation, communication and follow-through."],[11,20]],
 ["infopillar",ML,"Data Science Intern","InfoPillar Solution","1 month, awarded 25 Mar 2022",["Completed a one-month data science internship."],[9]],
 ["twowaits",ML,"Data Science and ML Scholar Intern","Twowaits Technologies","1 – 30 Nov 2021",["Completed the Tathastu data science and machine learning internship."],[21]],
 ["wdo",ML,"Data Mining Intern","World Development Organization","1 month from 1 Nov 2021",["Completed a data mining internship.","Noted as hardworking, efficient and sincere."],[22]],
 ["intern-academy",ML,"Data Science and ML Intern","The Intern Academy","Oct – Nov 2021",["Member of team Code Eclipse in the Monsoon Internship Program."],[8]],
 ["techq",ML,"Data Science Intern","Techq Konnect Technologies","13 Sep – 13 Oct 2021",["Built YouTube spam detection and COVID-19 X-ray testing projects.","Built a campus placement prediction portal and a sales forecasting web app."],[18]],
 ["lgm",ML,"Data Science Intern (virtual)","LetsGrowMore","1 Sep – 1 Oct 2021",["Active participant in the data science virtual internship."],[10]],
 ["ineuron",ML,"Data Science Intern","iNeuron","24 Aug – 20 Sep 2021",["Built a flight fare prediction project end to end.","Completed it on time, with performance rated excellent."],[7]],
 ["swabhav",DL,"Deep Learning Intern","Swabhav Techlabs","4 Dec 2021 – 9 Jan 2022",["Delivered the assigned deep learning project on schedule.","Completed the company’s deep learning course."],[15,16]],
 ["admybrand",WEB,"Data Science Intern","ADmyBRAND","15 Jan – 15 Mar 2022",["Helped the backend team build a search engine with data.","Developed data restructuring components for the company website."],[1]],
 ["ansrcoach",WEB,"Web Development Intern","AnsrCoach","1 – 31 Dec 2021",["Completed a web development internship."],[2]],
 ["leadsflick",BIZ,"Business Development Intern","Leads Flick","5 Oct – 5 Nov 2020",["Recognised for outstanding contribution to the programme."],[12]],
 ["younity",BIZ,"Campus Ambassador Intern","Younity.in","4 Oct – 4 Nov 2020",["Noted as punctual, hardworking and inquisitive."],[13]],
 ["acewriters",BIZ,"Participant","Ace Writers Hub","Certified 28 Jan 2022",["Recognised for achievements and participation."],[3]]
];
// [title, issuer, date, course page]
const certs = [
 ["Developer Program (virtual experience)","Accenture via Forage","Aug 2021",1],
 ["Master Python with NumPy for Data Science and ML","Udemy","Jun 2021",4],
 ["Learn Data Science Tutorial","Skillzcafe","Nov 2020",3],
 ["Crash Course on Python","Google via Coursera","Jul 2020",6],
 ["Building Arduino Robots and Devices","MIPT via Coursera","Jul 2020",2],
 ["Programming for Everybody (Python)","University of Michigan via Coursera","Jun 2020",5],
 ["Career Edge: Young Professional","TCS iON","Jun 2020",8],
 ["Introduction to Artificial Intelligence","NPTEL via TCS iON","Apr 2020",7]
];
const GH="https://github.com/Poojasharma1301";
// [id, title, category, summary, points, skills, repo]
const projects = [
 ["netra","Netra 2.0: Tech Assistant for the Blind",DL,"Smart glasses that read text aloud and identify objects and faces.",["Final-year engineering project on Raspberry Pi.","Text detection with EAST, converted to audio.","Object detection and recognition of family members."],["Deep Learning","OpenCV","Raspberry Pi"],""],
 ["covid","COVID-19 Testing Using X-Rays",DL,"A CNN that screens chest X-rays.",["Merged COVID-positive and negative X-ray datasets.","Reached 92% accuracy.","Served through a Flask app."],["CNN","OpenCV","Flask"],"Covid_Testing_Using_X-Rays"],
 ["spam","YouTube Spam Detection",ML,"Web app that classifies comments as spam or not spam.",["Combined comments from five videos (UCI dataset).","Multinomial Naive Bayes with 90% accuracy."],["NLP","Machine Learning","Flask"],"Youtube_Spam_Detection_Webapp"],
 ["fare","Flight Fare Prediction",ML,"Web app that estimates flight ticket prices.",["Models how fares change with several factors.","Built end to end during the iNeuron internship."],["Machine Learning","Python"],""],
 ["churn","Customer Churn Prediction",ML,"Predicts whether a customer is likely to leave.",["Random forest classifier on customer details.","Web app front end for predictions."],["Random Forest","Flask"],"ccp-webapp-pooja"],
 ["placement","Campus Placement Prediction",ML,"Portal that predicts placement outcomes.",["Random forest classifier with 83.33% accuracy.","Flask web form for student details."],["Random Forest","Flask"],"Campus_Placement_Portal"],
 ["sales","Sales Forecasting Web App",ML,"Forecasts sales through a web interface.",["Cleaned sales data and trained a saved model.","Served predictions with Flask."],["Data Cleaning","Machine Learning","Flask"],"Sales_Forecasting_ML_Webapp"],
 ["password","Password Strength Classifier","NLP","Classifies how strong a password is.",["Treats passwords as text data.","Explored and modelled in a notebook."],["NLP","Python"],"Password_Strength_NLP_Model"],
 ["captcha","Captcha Recognition",DL,"Reads the characters in captcha images.",["Trains on a set of captcha images in a notebook."],["Deep Learning","Python"],"Captcha_Recognition"],
 ["catdog","Cat and Dog Classifier",DL,"Image classifier for cats and dogs.",["Compares several network layer and input size setups."],["Deep Learning","CNN"],"Cat_Dog"],
 ["object","Custom Object Detection",DL,"Detects chosen objects in images.",["Custom detection workflow in a notebook."],["Deep Learning","OpenCV"],"Object_Detection"],
 ["face","Face Recognition",DL,"Detects and recognises faces.",["Uses a Haar cascade for face detection.","Includes a simple front end."],["OpenCV","Python"],"Face_Recognition"],
 ["house","House Price Prediction",ML,"Predicts house prices from the Boston dataset.",["Regression analysis in a notebook."],["Data Analysis","Machine Learning"],"House_Price_Prediction"],
 ["wheelchair","Gesture-Controlled Wheelchair","Electronics","A wheelchair driven by hand gestures.",["Arduino Uno with a wireless transmitter and receiver."],["Arduino","Sensors"],"Arduino_Uno_Codes"],
 ["robot","Obstacle Avoiding Robot","Electronics","A robot that senses obstacles and turns away.",["Detects obstacles ahead and changes direction automatically."],["Arduino"],"Arduino_Uno_Codes"],
 ["trolley","Smart Trolley","Electronics","Academic mini project built on STM32.",["Embedded system prototype."],["STM32"],""],
 ["weather","Weather Forecasting System","Electronics","Academic mini project on Raspberry Pi.",["Embedded weather forecasting prototype."],["Raspberry Pi"],""]
];

const projectDetails = {
  sentinel: {
    kicker: "EMBEDDED SYSTEMS",
    title: "SENTINEL — Smart Security & Access Control",
    description: "SENTINEL is an ESP32-based security prototype that demonstrates keypad-controlled access, door-state sensing, local alerts, LCD status feedback, and Wi-Fi communication with a web dashboard. The project also includes network-traffic exploration using Wireshark.",
    tags: ["ESP32", "Embedded Systems", "Keypad", "LCD & RTC", "Wi-Fi", "Web Dashboard", "Wireshark"]
  },
  medical: {
    kicker: "DIGITAL DESIGN",
    title: "Smart Medical Processing Chip",
    description: "A VHDL design concept for processing medical measurements. The planned architecture includes sensor-data filtering, threshold-based decision logic, status outputs, and an alert signal.",
    tags: ["VHDL", "Xilinx ISE", "Digital Design", "Moving Average Filter", "Decision Logic"]
  },
  internix: {
    kicker: "SOFTWARE ENGINEERING",
    title: "Internix — University Lecture Library",
    description: "A group project concept for a university learning platform. Its scope includes lecture and course resources, student information, assignments, academic course organization, and account approval workflows.",
    tags: ["Web Development", "SIS", "LMS", "Software Engineering", "UI/UX"]
  },
  linefollower: {
    kicker: "ROBOTICS & EMBEDDED SYSTEMS",
    title: "Line Follower Robot Car",
    description: "An Arduino-based autonomous robotic car designed to detect and follow a predefined track. The project demonstrates the practical application of embedded programming, sensor-based navigation, and automated movement control.",
    tags: ["Arduino", "Embedded Systems", "Robotics", "Track Following"]
  },
  garage: {
    kicker: "HARDWARE & SOFTWARE INTEGRATION",
    title: "Smart Garage System",
    description: "A smart garage project combining hardware and software components to provide an automated garage management solution. The project focuses on integrating physical system components with software functionality to improve garage operations and control.",
    tags: ["Hardware Integration", "Software Development", "Automation", "Smart Systems"]
  },
  optimind: {
    kicker: "WEB DEVELOPMENT & SOFTWARE ENGINEERING",
    title: "OptiMind — Academic Scheduling System",
    description: "A web-based academic scheduling application designed to organize and manage schedules for university doctors, teaching assistants, and examinations. OptiMind aims to simplify academic timetable management and provide a more organized approach to scheduling academic activities.",
    tags: ["Web Application Development", "Academic Management", "Scheduling Systems", "Database Concepts"]
  },
  nileguard: {
    kicker: "DATA ANALYSIS & RESEARCH",
    title: "NileGuard — Climate & Reanalysis Dataset",
    description: "A climate data project focused on collecting, organizing, and analyzing climate and reanalysis datasets for Al Farhatiyah, Sharqia, Egypt. The project explores climate-related data and aims to support data-driven understanding through structured datasets and analytical approaches.",
    tags: ["Dataset Analysis", "Climate Data", "Data Processing", "Research", "Data Visualization"]
  }
};

const projectFeatures={"sentinel": ["Keypad-based access control", "Door-state sensing and local alerts", "LCD status feedback", "Wi-Fi link to a web dashboard", "Network-traffic exploration with Wireshark"], "medical": ["Sensor-data filtering", "Threshold-based decision logic", "Health-status outputs", "Alert signal"], "internix": ["Lecture and course resources", "Student information and assignments", "Course organization", "Account approval and role-based access"], "linefollower": ["Track detection with sensors", "Embedded programming on Arduino", "Automated movement control"], "garage": ["Physical components connected to software", "Automated garage operation and control"], "optimind": ["Schedules for university doctors", "Schedules for teaching assistants", "Examination timetables"], "nileguard": ["Collecting climate and reanalysis datasets", "Organizing structured data", "Analysis focused on Al Farhatiyah, Sharqia"]};
const projectScope={"medical": "Planned design scope", "internix": "Project scope"};
const projectVisuals={"sentinel": "<div class=\"project-visual sentinel-visual\"><div class=\"visual-grid\"></div><div class=\"device device-screen\"><span>SENTINEL</span><b>ACCESS CONTROL</b><div class=\"device-leds\"><i></i><i></i><i></i></div><div class=\"device-code\">\u2022\u2022\u2022\u2022</div></div><div class=\"visual-label\">IOT / SECURITY</div></div>", "medical": "<div class=\"project-visual ecg-visual\"><div class=\"ecg-top\">SIGNAL PROCESSING <span>ECG / 01</span></div><svg viewBox=\"0 0 500 170\" role=\"img\" aria-label=\"Decorative ECG waveform\"><path class=\"ecg-line\" d=\"M0 90 L65 90 L83 85 L97 96 L113 90 L142 90 L159 88 L173 90 L187 90 L204 25 L222 145 L240 68 L257 90 L315 90 L332 86 L347 95 L360 90 L385 90 L402 25 L420 145 L438 68 L455 90 L500 90\"/></svg><div class=\"ecg-bottom\"><span>FILTERED SIGNAL</span><span class=\"ecg-pulse\">\u25cf SIMULATION CONCEPT</span></div></div>", "internix": "<div class=\"project-visual internix-visual\"><div class=\"browser-window\"><div class=\"browser-bar\"><i></i><i></i><i></i><span>internix / library</span></div><div class=\"browser-body\"><div class=\"browser-side\"></div><div class=\"browser-main\"><b>LECTURE LIBRARY</b><div class=\"browser-lines\"></div><div class=\"browser-tiles\"><i></i><i></i><i></i></div></div></div></div><div class=\"visual-label\">EDTECH / WEB</div></div>", "linefollower": "<div class=\"project-visual robot-visual\"><div class=\"robot-track\"><span></span><span></span><span></span></div><div class=\"robot-car\"><i></i><b></b><i></i></div><div class=\"visual-label\">ROBOTICS / AUTONOMY</div></div>", "garage": "<div class=\"project-visual garage-visual\"><div class=\"garage-door\"><span></span><span></span><span></span><span></span></div><div class=\"garage-status\"><i></i> SMART GARAGE <b>CONTROL</b></div><div class=\"visual-label\">HARDWARE + SOFTWARE</div></div>", "optimind": "<div class=\"project-visual optimind-visual\"><div class=\"calendar-top\">OPTIMIND <span>ACADEMIC PLANNER</span></div><div class=\"calendar-grid\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=\"visual-label\">WEB APPLICATION</div></div>", "nileguard": "<div class=\"project-visual nileguard-visual\"><div class=\"climate-orb\">NG</div><div class=\"climate-data\"><span>CLIMATE DATA</span><b>AL FARHATIYAH</b><i></i><i></i><i></i></div><div class=\"visual-label\">DATA / RESEARCH</div></div>"};

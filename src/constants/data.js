import {
  Cpu,
  CircuitBoard,
  Wifi,
  Wrench,
  Film,
  Bot,
  Trophy,
  Users,
  Calendar,
  Rocket,
  Code,
  Microchip,
  Brain,
  Cog,
  Camera,
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Divisions', href: '#divisions' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: 120, suffix: '+', label: 'Active Members' },
  { value: 45, suffix: '+', label: 'Projects Built' },
  { value: 30, suffix: '+', label: 'Awards Won' },
  { value: 8, suffix: '', label: 'Years Active' },
]

export const DIVISIONS = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Software development, algorithms, competitive programming, and robot control systems.',
    icon: Code,
    tags: ['C++', 'Python', 'ROS', 'Algorithm'],
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'group-hover:border-blue-500/30',
  },
  {
    id: 'embedded',
    title: 'Embedded System',
    description: 'Microcontroller programming, sensor integration, and real-time control systems.',
    icon: Microchip,
    tags: ['Arduino', 'STM32', 'ESP32', 'Firmware'],
    color: 'from-emerald-500/20 to-green-500/20',
    borderColor: 'group-hover:border-emerald-500/30',
  },
  {
    id: 'iot-ai',
    title: 'IoT & AI',
    description: 'Internet of Things solutions, machine learning, computer vision, and intelligent systems.',
    icon: Brain,
    tags: ['TensorFlow', 'OpenCV', 'MQTT', 'Edge AI'],
    color: 'from-violet-500/20 to-purple-500/20',
    borderColor: 'group-hover:border-violet-500/30',
  },
  {
    id: 'mechanical',
    title: 'Mechanical',
    description: 'Robot design, 3D modeling, CAD/CAM, structural analysis, and fabrication.',
    icon: Cog,
    tags: ['SolidWorks', '3D Print', 'CNC', 'CAD'],
    color: 'from-orange-500/20 to-amber-500/20',
    borderColor: 'group-hover:border-orange-500/30',
  },
  {
    id: 'multimedia',
    title: 'Multimedia',
    description: 'Documentation, graphic design, video production, and social media management.',
    icon: Camera,
    tags: ['Figma', 'Premiere', 'Photography', 'Design'],
    color: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'group-hover:border-pink-500/30',
  },
]

export const PROJECTS = [
  {
    id: 1,
    title: 'Autonomous Line Follower',
    description: 'High-speed line following robot with PID control and custom PCB design for national competition.',
    image: null,
    tags: ['STM32', 'PID Control', 'PCB Design'],
    category: 'Competition',
    year: '2025',
    span: 'col-span-2',
  },
  {
    id: 2,
    title: 'Smart Greenhouse IoT',
    description: 'Automated greenhouse monitoring system with sensor network and real-time dashboard.',
    image: null,
    tags: ['ESP32', 'MQTT', 'React', 'Node.js'],
    category: 'IoT',
    year: '2025',
    span: 'col-span-1',
  },
  {
    id: 3,
    title: 'Computer Vision SLAM',
    description: 'Simultaneous Localization and Mapping for autonomous mobile robot navigation.',
    image: null,
    tags: ['ROS2', 'OpenCV', 'LiDAR', 'Python'],
    category: 'AI/ML',
    year: '2024',
    span: 'col-span-1',
  },
  {
    id: 4,
    title: 'Hexapod Walking Robot',
    description: 'Six-legged walking robot with inverse kinematics and terrain adaptation capabilities.',
    image: null,
    tags: ['Servo', 'Kinematics', '3D Print', 'Arduino'],
    category: 'Mechanical',
    year: '2024',
    span: 'col-span-2',
  },
  {
    id: 5,
    title: 'Warehouse Robot Arm',
    description: 'Robotic arm for automated warehouse picking with computer vision object detection.',
    image: null,
    tags: ['ROS', 'MoveIt', 'YOLOv8', 'Gazebo'],
    category: 'Automation',
    year: '2024',
    span: 'col-span-1',
  },
  {
    id: 6,
    title: 'Drone Delivery System',
    description: 'Autonomous quadcopter for campus delivery with GPS waypoint navigation.',
    image: null,
    tags: ['ArduPilot', 'GPS', 'Telemetry', 'PX4'],
    category: 'Aerial',
    year: '2025',
    span: 'col-span-1',
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Kontes Robot Indonesia',
    position: '1st Place',
    organizer: 'Kementerian Pendidikan',
    year: '2025',
    category: 'National',
  },
  {
    title: 'IoT Innovation Challenge',
    position: '2nd Place',
    organizer: 'Telkom Indonesia',
    year: '2025',
    category: 'National',
  },
  {
    title: 'RoboCup Asia Pacific',
    position: '3rd Place',
    organizer: 'RoboCup Federation',
    year: '2024',
    category: 'International',
  },
  {
    title: 'GEMASTIK XVI',
    position: '1st Place',
    organizer: 'Kemendikbud',
    year: '2024',
    category: 'National',
  },
  {
    title: 'ABU Robocon',
    position: 'Best Design Award',
    organizer: 'ABU',
    year: '2024',
    category: 'International',
  },
  {
    title: 'Hackathon IoT Nasional',
    position: '1st Place',
    organizer: 'Kominfo',
    year: '2023',
    category: 'National',
  },
]

export const ACTIVITIES = [
  {
    title: 'National Robotics Workshop',
    description: 'Intensive workshop on ROS2 and autonomous systems.',
    type: 'Workshop',
    height: 'h-64',
  },
  {
    title: 'IoT Seminar Series',
    description: 'Industry experts sharing IoT trends and technologies.',
    type: 'Seminar',
    height: 'h-48',
  },
  {
    title: 'Kontes Robot Indonesia',
    description: 'Competing at the national robotics competition.',
    type: 'Competition',
    height: 'h-72',
  },
  {
    title: 'Arduino Beginner Class',
    description: 'Introduction to embedded systems for new members.',
    type: 'Workshop',
    height: 'h-56',
  },
  {
    title: 'Robot Design Sprint',
    description: '48-hour intensive robot prototyping challenge.',
    type: 'Hackathon',
    height: 'h-64',
  },
  {
    title: 'Tech Talk: AI in Robotics',
    description: 'Exploring AI applications in modern robotics.',
    type: 'Seminar',
    height: 'h-52',
  },
]

export const TEAM_MEMBERS = [
  {
    name: 'Ahmad Rizky',
    role: 'Ketua Umum',
    division: 'Leadership',
    image: null,
  },
  {
    name: 'Siti Nurhayati',
    role: 'Wakil Ketua',
    division: 'Leadership',
    image: null,
  },
  {
    name: 'Budi Santoso',
    role: 'Kepala Divisi Programming',
    division: 'Programming',
    image: null,
  },
  {
    name: 'Dewi Anggraini',
    role: 'Kepala Divisi Embedded',
    division: 'Embedded System',
    image: null,
  },
  {
    name: 'Farhan Maulana',
    role: 'Kepala Divisi IoT & AI',
    division: 'IoT & AI',
    image: null,
  },
  {
    name: 'Putri Wulandari',
    role: 'Kepala Divisi Mechanical',
    division: 'Mechanical',
    image: null,
  },
  {
    name: 'Rafi Pratama',
    role: 'Kepala Divisi Multimedia',
    division: 'Multimedia',
    image: null,
  },
  {
    name: 'Nadia Safitri',
    role: 'Sekretaris',
    division: 'Administration',
    image: null,
  },
]

export const TIMELINE = [
  { year: '2017', title: 'Founded', description: 'UKM Robotika 45 was officially established at Untag Surabaya.' },
  { year: '2018', title: 'First Competition', description: 'First participation in Kontes Robot Indonesia regional level.' },
  { year: '2019', title: 'Lab Established', description: 'Dedicated robotics laboratory setup with modern equipment.' },
  { year: '2020', title: 'Digital Transformation', description: 'Adapted to virtual workshops and online collaboration.' },
  { year: '2021', title: 'IoT Division', description: 'Expanded with IoT & AI division to embrace emerging tech.' },
  { year: '2022', title: 'National Recognition', description: 'First national championship win at Kontes Robot Indonesia.' },
  { year: '2023', title: 'International Stage', description: 'Represented Indonesia at ABU Robocon Asia-Pacific.' },
  { year: '2024', title: 'Innovation Hub', description: 'Became a campus innovation hub for robotics and AI research.' },
  { year: '2025', title: 'Growing Strong', description: '120+ active members across 5 specialized divisions.' },
]

export const RECRUITMENT_STEPS = [
  { step: 1, title: 'Registration', description: 'Fill out the online registration form', period: 'Sept 1-15' },
  { step: 2, title: 'Selection', description: 'Technical and interview assessment', period: 'Sept 16-22' },
  { step: 3, title: 'Orientation', description: 'Introduction to UKM and divisions', period: 'Sept 23-28' },
  { step: 4, title: 'Welcome', description: 'Official member onboarding', period: 'Oct 1' },
]

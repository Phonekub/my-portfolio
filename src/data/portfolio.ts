
export const navigationLinks = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Contact', path: '/#contact' },
];

export const featuredProjects = [
  {
    id: 'trade-area-management',
    category: 'Web Application',
    title: 'Project Web Map Service',
    githubUrl: 'https://github.com/Phonekub',
    description:
      'ระบบ Web Map Service สำหรับจัดการและวิเคราะห์ข้อมูลเชิงพื้นที่ Web Map Service for Spatial Data Management and POI Analysis ',
    fullDescription:
      'ระบบ Web Map Service สำหรับจัดการและวิเคราะห์ข้อมูลเชิงพื้นที่ Web Map Service for Spatial Data Management and POI Analysis \nโครงงานนี้นำเสนอการพัฒนา “ระบบ Web Map Service สำหรับจัดการและวิเคราะห์ข้อมูลเชิงพื้นที่” ซึ่งเป็นเว็บแอปพลิเคชันที่ช่วยให้ผู้ใช้สามารถแสดงผล การวาดพื้นที่ ค้นหา และจัดการข้อมูลสถานที่สำคัญ (POI) บนแผนที่ออนไลน์ได้อย่างมีประสิทธิภาพ ระบบถูกออกแบบให้รองรับการจัดการข้อมูลเชิงพื้นที่โดยใช้เทคโนโลยี OpenLayers สำหรับการแสดงผลและโต้ตอบกับแผนที่บนฝั่งผู้ใช้ (Frontend) และใช้ PostGIS บนฐานข้อมูล PostgreSQL สำหรับการวิเคราะห์และจัดเก็บข้อมูลเชิงพื้นที่บนฝั่งเซิร์ฟเวอร์ (Backend) โดยมีการเชื่อมต่อผ่าน RESTful API เพื่อให้สามารถแลกเปลี่ยนข้อมูลระหว่างส่วนต่าง ๆ ได้อย่างรวดเร็วและปลอดภัย \nฟีเจอร์หลักของระบบประกอบด้วย การแสดงผลแผนที่จาก OpenStreetMap, การวาดและแก้ไขพื้นที่ (Polygon, Circle, Rectangle), การค้นหาและวิเคราะห์ข้อมูลเชิงพื้นที่ เช่น การค้นหาจุดที่อยู่ในพื้นที่ที่กำหนดหรือใกล้กับ POI ที่สนใจ และการจัดการข้อมูลสถานที่สำคัญผ่านฟอร์มบนหน้าเว็บ ระบบมีการตรวจสอบความถูกต้องของข้อมูล เช่น การเช็ค Overlap ของพื้นที่ผ่าน API และการตรวจสอบพิกัดก่อนบันทึกลงฐานข้อมูล เพื่อป้องกันปัญหาข้อมูลซ้ำซ้อนหรือผิดพลาด\n**ประสบการณ์ที่ได้รับจากการฝึกงาน**\n- ได้เรียนรู้และประยุกต์ใช้เครื่องมือระดับมืออาชีพในการทำงานจริง เช่น Sourcetree, DBeaver และ PostgreSQL\n- ได้สัมผัสบรรยากาศการทำงานร่วมกับทีมพัฒนาซอฟต์แวร์ มีการประชุมอัปเดตความคืบหน้าและสื่อสารกันตลอดระยะเวลาการทำงาน\n- ได้ประสบการณ์ในการแก้ปัญหาระบบจากการทำงานจริง โดยเฉพาะกระบวนการทำงานร่วมกับทีม QC เมื่อได้รับแจ้ง Defect ทำให้ได้ฝึกทักษะการตรวจสอบและแก้ไขโค้ดอย่างเป็นระบบและรอบคอบมากขึ้น',
    badges: ['React & TypeScript', 'NestJS', 'PostGIS', 'OpenLayers', 'Tailwind CSS', 'TypeORM', 'Soucetree', 'DBeaver'],
    icon: 'map',
    variant: 'large' as const,
    images: ['/projects/trade-area-management-1.png', '/projects/trade-area-management-2.png', '/projects/trade-area-management-3.png', '/projects/trade-area-management-4.png', '/projects/trade-area-management-5.png'],
  },
  {
    id: 'court-reservation-mobile',
    category: 'Mobile Application',
    title: 'Project Court reservation mobile application',
    description:
      'Application จองคอร์ทกีฬาแบบเรียลไทม์',
    fullDescription:
      'Application จองคอร์ทกีฬาแบบเรียลไทม์ ที่รองรับการค้นหา การจองและการจัดการสถานะการใช้คอร์ท รวมถึงระบบการแจ้งเตือนให้ผู้ใช้ทราบเมื่อมีการเปลี่ยนแปลงการจอง พร้อมด้วยระบบการชำระเงินที่ปลอดภัย\n\nนี่คือโปรเจกต์ที่ผมได้ทำร่วมกับเพื่อนๆ ในทีมอย่างจริงจังตลอดทั้งเทอม โดยเป็นระบบที่มีสเกลค่อนข้างใหญ่ แบ่งการทำงานออกเป็น 3 ฝั่งอย่างชัดเจน ได้แก่ **Web Admin** สำหรับผู้ดูแลระบบส่วนกลาง, **Web Owner** สำหรับเจ้าของคอร์ทใช้บริหารจัดการ และ **Mobile Application** สำหรับลูกค้าทั่วไปใช้ในการจองคอร์ท\n\nในโปรเจกต์นี้ ผมได้รับมอบหมายให้รับผิดชอบหลักในส่วนของ **Mobile Application** โดยเน้นไปที่การพัฒนา **Front-end** เป็นหลัก การทำงานของเราเริ่มต้นตั้งแต่ศูนย์ เริ่มจากการช่วยกันวิเคราะห์กลุ่มเป้าหมาย (Target Audience) และปัญหา (Pain points) ของผู้ใช้งาน จากนั้นจึงนำมาช่วยกันร่างต้นแบบ (Draft Prototype) และออกแบบหน้าจอ (UI/UX) บน Figma ก่อนที่จะลงมือเขียนโค้ดและพัฒนาแอปพลิเคชันขึ้นมาจริงๆ\n\nการได้ทำโปรเจกต์นี้ทำให้ผมได้เรียนรู้กระบวนการพัฒนาซอฟต์แวร์แบบครบวงจร การทำงานเป็นทีม การออกแบบ UI/UX และการนำเทคโนโลยีมาประยุกต์ใช้เพื่อแก้ปัญหาจริง ซึ่งเป็นประสบการณ์ที่มีค่ามากๆ ครับ',
    badges: ['React Native', 'TypeScript', 'figma', 'mySQL'],
    icon: 'smart_toy',
    variant: 'small' as const,
    images: ['/projects/court-reservation-mobile-1.png', '/projects/court-reservation-mobile-2.png', '/projects/court-reservation-mobile-3.png', '/projects/court-reservation-mobile-4.png', '/projects/court-reservation-mobile-5.png', '/projects/court-reservation-mobile-6.png', '/projects/court-reservation-mobile-7.png'],
  },
  {
    id: 'certificate-gosoft',
    category: 'Certificate',
    title: 'Certificate บริษัท โกซอฟท์ (ประเทศไทย) จำกัด',
    description:
      'จบฝึกงานจาก บริษัท โกซอฟท์ (ประเทศไทย) จำกัด',
    fullDescription:
      'จบฝึกงานจาก บริษัท โกซอฟท์ (ประเทศไทย) จำกัด',
    badges: [],
    icon: 'workspace_premium',
    variant: 'small' as const,
    images: ['/projects/internship.png',],
  },
  {
    id: 'coding',
    category: 'Competition',
    subCategory: 'Certificate',
    title: 'Cyber Geek Club Sriracha',
    description:
      'แข่งขันเขียน code แก้ปัญหา',
    fullDescription:
      ' ได้เข้าร่วมแข่งขัน code battle ในมหาลัย ได้ฝึกแก้ปัญหาโจทย์ต่างๆ ได้เรียนรู้เทคนิควิธีการคิดแก้ปัญหาใหม่ และการทำงานเป็นทีม มีโจทย์ยาก ปานกลาง และง่าย โดยแต่ละโจทย์ก็จะมีคะแนนต่างกันไป และมีเวลาจำกัดแค่ 3 ชั่วโมง ในการแก้โจทย์ทั้งหมด',
    badges: ['C++', 'Competitive Programming'],
    icon: 'dashboard_customize',
    variant: 'large' as const,
    images: ['/projects/code-1.jpg', '/projects/code-2.jpg', '/projects/code-3.jpg'],
  },
  {
    id: 'auto-door',
    category: 'IoT & Hardware',
    title: 'Smart Door',
    description:
      'ระบบประตูอัตโนมัติ สามารถตรวจจับเมื่อกุญแจอยู่ใกล้ประตู',
    fullDescription:
      ' ระบบประตูอัตโนมัติ สามารถตรวจจับเมื่อกุญแจอยู่ใกล้ประตู และเปิดประตูอัตโนมัติ ประตูจะปลดล๊อคเองเมื่อผู้ใช้เข้าใกล้ประตู โดยผู้ใช้จะต้องมีกุญแจอยู่ด้วยจึงจะปลดล๊อคได้ หรือจะปลดล๊อคด้วยรหัสผ่าน keypad ก็ได้ สามารถตั้ง permission ให้แต่ละกุญแจ สามารถปลดล๊อคประตูไหนได้บ้าง การทำงานเมื่อเข้าใกล้ประตู จะตรวจเช็คด้วย ultrasonic sensor และตัวประตูจึงจะเปิดรับรหัสผ่านจากกุญแจ และเช็คว่ารหัสผ่านถูกต้องไหม รวมถึงเช็ค permission ว่ากุญแจดอกนั้นสามารถปลดล๊อคประตูนั้นได้หรือไหม',
    badges: ['C++', 'Arduino', 'ESP32', 'Ultrasonic sensor', 'PCB'],
    icon: 'inventory_2',
    variant: 'large' as const,
    images: ['/projects/smart-door-1.jpg', '/projects/smart-door-2.jpg', '/projects/smart-door-3.png', '/projects/smart-door-4.png',],
  },
  {
    id: 'project-planner',
    category: 'Mobile Application',
    title: 'Project Planner',
    description:
      'แอปวางแผนงานหรือ to do list ต่างๆ ในชีวิตประจำวัน',
    fullDescription:
      'แอปวางแผนงานหรือ to do list ต่างๆ ในชีวิตประจำวัน ในส่วนของรูป 1-3 จะเป็นตัว Prototype Figma ส่วน 4-6 จะเป็นหน้าตาบน app \n **วัตถุประสงค์** \n1.ช่วยในการวางแผนตารางเวลาชีวิตให้มีประสิทธิภาพ ลดความสับสนในการวางแผนงาน และ เพื่อให้เห็นภาพรวมของกิจกรรมที่ต้องทำในชีวิตประจำวัน\n2.ช่วยปรับปรุงการจัดการเวลาและการทำงานให้มีประสิทธิภาพมากที่สุด\n3.ผู้ใช้สามารถเพิ่มกิจกรรม กำหนดการ การจัดลำดับความสำคัญของกิจกรรม และสามารถตรวจสอบกิจกรรมได้\n4.ออกแบบให้ใช้งานง่ายและมีความยืดหยุ่นสูง สามารถปรับแต่งแผนงานได้ตามความต้องการของผู้ใช้\n5.สามารถตอบสนองความต้องการของกลุ่มเป้าหมายที่มีจุดประสงค์ในการจัดตารางชีวิตให้มีประสิทธิภาพมากขึ้น\n**ฟังก์ชันการใช้งานแอปพลิเคชัน**\n- สามารถ Login หรือ Createaccount ได้\n- สามารถเลือกเดือนที่ต้องการจะดู\n- สารมารถเลือกสัปดาห์ที่ต้องการจะดู\n- สามารถรีเซ็ตพาสเวิร์ดหรืออีเมลได้\n- สามารถเพิ่มกิจกรรม วันเริ่มวันจบ เวลาเริ่มและเวลาจบ และเลือกลำดับความสำคัญได้\n- สามารถดูกิจกรรมที่เพิ่มได้',
    badges: ['Tailwind CSS', 'React Native', 'Figma'],
    icon: 'web',
    variant: 'small' as const,
    images: ['/projects/planner-1.png', '/projects/planner-2.png', '/projects/planner-3.png', '/projects/planner-4.png', '/projects/planner-5.png', '/projects/planner-6.png',],
  },
  {
    id: 'pet-shop',
    category: 'Web Application',
    title: 'Project Pet Shop',
    description:
      'Web ขายสัตว์เลี้ยง (Pet Shop Web Application)',
    fullDescription:
      'นี่คือ **"โปรเจกต์พัฒนาเว็บไซต์แบบจริงๆ จังๆ ชิ้นแรก"** ในชีวิตการเขียนโปรแกรมของผมครับ!\n\nจุดเริ่มต้นของโปรเจกต์ Pet Shop เกิดจากความตั้งใจที่อยากจะลองนำความรู้พื้นฐานทั้งหมดที่ได้เรียนมา ไม่ว่าจะเป็น HTML, CSS, JavaScript และ Python มาประยุกต์ใช้เพื่อสร้างสรรค์ชิ้นงานที่สามารถใช้งานได้จริง ผมจึงเลือกทำเป็น "เว็บไซต์ขายสัตว์เลี้ยง (Pet Shop Web Application)" ซึ่งเป็นโจทย์ที่น่าสนใจและได้ฝึกฝนทักษะอย่างครบถ้วน ทั้งในส่วนของการออกแบบหน้าตาเว็บไซต์ (UI) ให้มีความดึงดูด น่าใช้งาน ไปจนถึงการเขียนระบบหลังบ้าน\n\nหนึ่งในบทเรียนที่สำคัญที่สุดจากโปรเจกต์นี้คือการได้ลงมือทำและทำความเข้าใจระบบ **CRUD (Create, Read, Update, Delete)** อย่างแท้จริง ผมได้เรียนรู้วิธีการจัดการกับข้อมูลสัตว์เลี้ยง ไม่ว่าจะเป็นการเพิ่มข้อมูลสินค้าหรือสัตว์เลี้ยงใหม่ (Create) การดึงข้อมูลมาแสดงผลบนหน้าเว็บ (Read) การแก้ไขรายละเอียดข้อมูล (Update) และการลบทิ้ง (Delete) ซึ่งเป็นหัวใจหลักในการทำงานของ Web Application ทั่วไป\n\nแม้เทคโนโลยีที่เลือกใช้ในตอนนั้นจะเป็นการเขียนพื้นฐาน แต่โปรเจกต์นี้เปรียบเสมือนก้าวแรกที่สำคัญมากๆ ที่ทำให้ผมเข้าใจภาพรวมของการพัฒนาเว็บไซต์ได้อย่างชัดเจน และช่วยจุดประกายความหลงใหลในการทำเว็บจนนำไปสู่การต่อยอดเทคโนโลยีที่ซับซ้อนขึ้นในเวลาต่อมาครับ',
    badges: ['HTML', 'JavaScript', 'CSS', 'Python'],
    icon: 'pets',
    variant: 'large' as const,
    images: ['/projects/petshop-1.png', '/projects/petshop-2.png', '/projects/petshop-3.png', '/projects/petshop-4.png', '/projects/petshop-5.png'],
  },
];

export const techStack = [
  'REACT',
  'TYPESCRIPT',
  'NESTJS',
  'POSTGIS',
  'TAILWIND CSS',
  'DAISYUI',
  'VERCEL',
  'GIT',
  'SOUCETREE',
  'FIGMA',
  'DBEAVER',
];

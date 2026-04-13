// ============================================================
// app.js — DSS Portal v2
// ============================================================

// ============================================================
// KNOWLEDGE BASE — แต่ละทีม + Error ที่พบไม่บ่อย (rare)
// ============================================================
const knowledgeBase = [

  // ── INFRASTRUCTURE ──────────────────────────────────────────
  {
    code:"HTTP 500", title:"Internal Server Error — HTTP 500",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:95, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"HTTP 500",d:"HTTP Status Code บ่งชี้ Server-side error"},{k:"Internal Server Error",d:"ข้อความ Error มาตรฐาน"},{k:"500",d:"Response code ที่ระบบส่งกลับ"}],
    whyTeam:"เป็น Application Server Layer error ทีม Infrastructure ดูแล Server, Process, Memory และ Config ของ Web/App Server โดยตรง",
    desc:"Application Server ตอบสนองผิดพลาด อาจเกิดจาก memory leak, unhandled exception หรือ config ผิดพลาด",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ตรวจสอบ Server Log ใน Kibana","ดู CPU/Memory usage ใน Grafana","Restart Application Service หากจำเป็น","แจ้ง Infra Lead ทาง Slack #infra-oncall"]
  },
  {
    code:"HTTP 502/503/504", title:"Bad Gateway / Service Unavailable / Timeout",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:93, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"502",d:"Bad Gateway"},{k:"503",d:"Service Unavailable"},{k:"504",d:"Gateway Timeout"},{k:"Load Balancer",d:"อุปกรณ์ที่อาจเป็นต้นเหตุ"}],
    whyTeam:"ปัญหาอยู่ที่ Network Layer และ Load Balancer/Reverse Proxy ซึ่งอยู่ในความรับผิดชอบของ Infra Team",
    desc:"Load Balancer ไม่สามารถส่งต่อ request ไปยัง Backend ได้ เกิดจาก service หยุดทำงาน, overload หรือ network ขัดข้อง",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ตรวจสอบ Load Balancer Status","ดู Backend service health check","ตรวจ Network Connectivity ระหว่าง node","Failover ไปยัง standby server"]
  },
  {
    code:"Disk Full", title:"พื้นที่ Disk เต็ม (No Space Left)",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:96, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"Disk Full",d:"ข้อความ Error ทั่วไป"},{k:"No space left",d:"ข้อความจาก Linux/Windows"},{k:"Storage",d:"คำที่ User มักใช้รายงาน"}],
    whyTeam:"การจัดการ Storage, Disk Quota และ Volume Expansion เป็นงานของ Infrastructure Team โดยตรง",
    desc:"พื้นที่ Disk บน Server เต็มหรือเหลือน้อยกว่า 5% ทำให้ไม่สามารถบันทึกไฟล์, Log หรือข้อมูลได้",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ตรวจสอบ Disk Usage ด้วย df -h","ลบ Log เก่าและ Temp files","ขยาย Volume ผ่าน vSphere/Cloud Console","ตั้ง Alert เมื่อ Disk เกิน 80%"]
  },
  {
    code:"SSL Certificate Expired", title:"SSL Certificate หมดอายุ",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:99, confLevel:"h", priority:"critical", freq:"common",
    keywords:[{k:"SSL",d:"Secure Socket Layer"},{k:"Certificate",d:"ใบรับรองความปลอดภัย"},{k:"HTTPS Error",d:"Browser แจ้งเตือนเมื่อ Cert ผิดพลาด"},{k:"NET::ERR_CERT_DATE_INVALID",d:"Error code ใน Chrome"}],
    whyTeam:"การ Renew และ Deploy SSL Certificate อยู่ในความรับผิดชอบของ Infrastructure Team ที่ดูแล Web Server",
    desc:"ใบรับรอง SSL/TLS หมดอายุ ผู้ใช้จะเห็นคำเตือน Browser และไม่สามารถเข้าระบบผ่าน HTTPS ได้",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ตรวจสอบวันหมดอายุด้วย openssl s_client","ออก Certificate ใหม่จาก CA","Deploy Certificate บน Web Server/Load Balancer","ตั้ง Calendar Alert ล่วงหน้า 30 วัน"]
  },
  // RARE — Infrastructure
  {
    code:"Kernel Panic / BSOD", title:"Server Kernel Panic หรือ Blue Screen (BSOD)",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:92, confLevel:"h", priority:"critical", freq:"rare",
    keywords:[{k:"Kernel Panic",d:"Linux crash แบบรุนแรง"},{k:"BSOD",d:"Blue Screen of Death ใน Windows Server"},{k:"Server Crash",d:"คำที่ User รายงาน"},{k:"reboot",d:"Server restart เองโดยไม่ตั้งใจ"}],
    whyTeam:"Kernel Panic เกิดจาก hardware failure, driver conflict หรือ memory error ซึ่งต้องการ Infra Team เข้าวิเคราะห์ Physical/Virtual Machine โดยตรง",
    desc:"Server เกิด Kernel Panic หรือ BSOD และ Reboot เองโดยไม่มีการแจ้งเตือนล่วงหน้า เกิดขึ้นไม่บ่อยแต่กระทบหนักมาก มักเกิดจาก RAM เสีย, Driver ผิดพลาด หรือ Disk Controller ขัดข้อง",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ดู Kernel Log (/var/log/kern.log) หรือ Windows Event Viewer","ตรวจสอบ Hardware Health (RAM, Disk, CPU Temperature)","วิเคราะห์ Core Dump File","แจ้ง Senior Infra Engineer ทันที"]
  },
  {
    code:"Time Sync Error / NTP Fail", title:"Server เวลาไม่ตรง / NTP Synchronization Failed",
    team:"Infrastructure", teamClass:"infra", teamFull:"ทีม Infrastructure",
    confidence:85, confLevel:"h", priority:"medium", freq:"rare",
    keywords:[{k:"NTP",d:"Network Time Protocol"},{k:"Time Sync",d:"การซิงค์เวลา"},{k:"Clock Skew",d:"ความคลาดเคลื่อนของนาฬิการะหว่าง Server"},{k:"Certificate Error",d:"บางครั้งเวลาผิดทำให้ SSL ใช้ไม่ได้"}],
    whyTeam:"การดูแล NTP Server และ Time Configuration ของ Server เป็นหน้าที่ Infrastructure Team เพราะกระทบ Authentication, Log Timestamp และ SSL",
    desc:"Server มีเวลาไม่ตรงกับ NTP Server ทำให้ Kerberos Authentication ล้มเหลว, SSL Certificate ถูกปฏิเสธ หรือ Log Timestamp ผิดพลาด พบไม่บ่อยแต่วินิจฉัยยาก",
    contact:{slack:"#infra-oncall",email:"infra@company.com",lead:"นาย ก. สมชาย",phone:"ext. 1201"},
    steps:["ตรวจสอบ Time Offset ด้วย ntpq -p หรือ w32tm /query","Sync เวลาด้วย ntpdate หรือ timedatectl","ตรวจสอบ Firewall ว่าเปิด UDP 123 หรือไม่","ตรวจสอบ NTP Server reachability"]
  },

  // ── ACCOUNTING ──────────────────────────────────────────────
  {
    code:"NAV Invoice Error", title:"Microsoft Dynamics NAV — Invoice บันทึกไม่ได้",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:93, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"NAV",d:"Microsoft Dynamics NAV ชื่อระบบ ERP"},{k:"Invoice",d:"ใบแจ้งหนี้"},{k:"Cannot post",d:"ข้อความ Error ใน NAV"},{k:"ใบแจ้งหนี้",d:"คำไทยที่ User ใช้"}],
    whyTeam:"Microsoft Dynamics NAV คือระบบ ERP ที่อยู่ในความรับผิดชอบของ Accounting Team ทั้งด้านการใช้งานและกระบวนการบัญชี",
    desc:"ไม่สามารถบันทึกหรือ Post Invoice ใน Microsoft Dynamics NAV ได้ อาจเกิดจาก GL Account ไม่ถูกต้อง, Period Locked หรือ Unbalanced Entry",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบว่า Accounting Period ยังเปิดอยู่","ดู GL Account ที่ใช้ว่า Active หรือไม่","ตรวจ Debit/Credit Balance","แจ้ง Accounting Lead อนุมัติแก้ไข"]
  },
  {
    code:"PR ส่งไม่ได้ / PR Error", title:"Purchase Requisition (PR) ส่งอนุมัติไม่ได้",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:91, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"PR",d:"Purchase Requisition ใบขอซื้อ"},{k:"Purchase Requisition",d:"ชื่อเต็มของเอกสาร"},{k:"อนุมัติไม่ได้",d:"User รายงานว่า Submit ไม่ได้"},{k:"ใบขอซื้อ",d:"คำไทยที่ใช้"}],
    whyTeam:"กระบวนการ PR เป็น Procurement Workflow ที่อยู่ในระบบ ERP ซึ่ง Accounting Team เป็นเจ้าของ Process และ Config",
    desc:"ผู้ใช้ไม่สามารถสร้างหรือส่ง Purchase Requisition เพื่อขออนุมัติได้ อาจเกิดจาก Approver ไม่ถูกกำหนด, Budget ไม่พอ หรือ Config Workflow ผิดพลาด",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบ Approval Matrix ว่า Approver มีการกำหนดไว้","ดู Budget ที่ขอ ว่าเกิน Limit หรือไม่","ตรวจสอบ Workflow Config ใน NAV","แจ้ง Accounting Lead แก้ไข Approver"]
  },
  {
    code:"PO Error / PO ไม่ขึ้น", title:"Purchase Order (PO) สร้างหรือแก้ไขไม่ได้",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:90, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"PO",d:"Purchase Order ใบสั่งซื้อ"},{k:"Purchase Order",d:"ชื่อเต็ม"},{k:"ใบสั่งซื้อ",d:"คำไทย"},{k:"Vendor",d:"ผู้ขายที่เชื่อมกับ PO"}],
    whyTeam:"Purchase Order เป็นเอกสารในกระบวนการจัดซื้อจัดจ้างที่อยู่ใน ERP Accounting Module ทีม Accounting ดูแลทั้ง Process และ Data",
    desc:"ไม่สามารถสร้าง PO จาก PR ได้ หรือแก้ไข PO ที่ Approve แล้วไม่ได้ อาจเกิดจาก Vendor ไม่ Active, Currency ไม่ถูกต้อง หรือ Period ปิด",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบ Vendor Master Data ว่า Active","ดู Currency และ Exchange Rate ที่ใช้","ตรวจสอบ Posting Date ว่าอยู่ใน Period ที่เปิด","ประสาน SA หากต้องแก้ Config"]
  },
  {
    code:"GR / Receiving Report Error", title:"Receiving Report / Goods Receipt บันทึกไม่ได้",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:88, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"GR",d:"Goods Receipt ใบรับสินค้า"},{k:"Receiving Report",d:"รายงานการรับสินค้า"},{k:"RR",d:"ชื่อย่อที่ใช้ภายใน"},{k:"รับสินค้า",d:"คำไทยที่ User ใช้"}],
    whyTeam:"Goods Receipt เชื่อมโยงกับ PO และ Inventory ใน ERP ทีม Accounting ดูแลกระบวนการรับสินค้าและการ Match กับใบสั่งซื้อ",
    desc:"ไม่สามารถบันทึก Receiving Report หรือ Goods Receipt เพื่อยืนยันการรับสินค้าได้ อาจเกิดจาก PO ยังไม่ Approve, จำนวนเกิน PO หรือ Warehouse Config ผิดพลาด",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบสถานะ PO ที่เชื่อมกับ GR","ดูจำนวนที่รับว่าเกิน PO Qty หรือไม่","ตรวจ Warehouse/Location ใน NAV","แจ้ง Accounting สำหรับการ Approve Manual"]
  },
  {
    code:"Budget Adjustment Error", title:"การปรับงบประมาณ (Budget Adjustment) ทำไม่ได้",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:89, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"Budget",d:"งบประมาณ"},{k:"Budget Adjustment",d:"การโอนหรือปรับงบ"},{k:"Budget Exceeded",d:"งบเกิน"},{k:"งบประมาณ",d:"คำไทย"}],
    whyTeam:"การจัดการงบประมาณและการปรับโอนงบเป็น Core Function ของ Accounting Team ที่ต้องดูแลทั้ง Finance และการตั้งค่าใน ERP",
    desc:"ไม่สามารถบันทึก Budget Adjustment หรือโอนงบประมาณระหว่าง Cost Center ได้ อาจเกิดจาก Budget Period ปิด, สิทธิ์ไม่พอ หรือ Workflow อนุมัติไม่ครบ",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบว่า Budget Period ยังเปิดรับการแก้ไข","ดูสิทธิ์ User ว่ามี Budget Adjustment Permission","ตรวจสอบ Approval Chain ว่าครบหรือยัง","แจ้ง CFO/Budget Controller อนุมัติ Manual"]
  },
  // RARE — Accounting
  {
    code:"NAV Database Connection Lost", title:"NAV สูญเสียการเชื่อมต่อ Database กะทันหัน",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:75, confLevel:"m", priority:"critical", freq:"rare",
    keywords:[{k:"NAV Connection",d:"NAV ไม่สามารถเชื่อมต่อ Database"},{k:"SQL Server",d:"Database ที่ NAV ใช้งาน"},{k:"Transaction aborted",d:"ข้อความ Error ใน NAV"},{k:"Cannot connect",d:"ข้อความ Error ที่ User เห็น"}],
    whyTeam:"แม้ปัญหา Database ปกติจะเป็น Infra แต่ NAV มี Service Account และ Connection String เฉพาะที่ Accounting Team ดูแลร่วมกับ Infra เพราะกระทบ Business Process โดยตรง",
    desc:"Microsoft Dynamics NAV สูญเสียการเชื่อมต่อกับ SQL Server Database กะทันหัน ขณะที่ User กำลังทำรายการ Transaction ที่ค้างอาจต้อง Rollback และ Reconcile ภายหลัง พบได้นานๆ ครั้ง",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["แจ้ง User หยุดทำรายการทันที","แจ้ง Infra Team ตรวจสอบ SQL Server Service","ตรวจสอบ Transaction ที่ค้างอยู่","Reconcile รายการก่อนและหลัง Downtime","บันทึก Incident Report"]
  },
  {
    code:"Year-End Closing Error", title:"ปิดบัญชีสิ้นปี (Year-End Close) ล้มเหลว",
    team:"Accounting", teamClass:"acct", teamFull:"ทีม Accounting",
    confidence:82, confLevel:"h", priority:"critical", freq:"rare",
    keywords:[{k:"Year-End",d:"การปิดบัญชีประจำปี"},{k:"Close Period",d:"การปิด Accounting Period"},{k:"Retained Earnings",d:"กำไรสะสม"},{k:"ปิดบัญชี",d:"คำไทย"}],
    whyTeam:"Year-End Closing เป็นกระบวนการบัญชีที่ซับซ้อน ต้องใช้ทั้งความรู้ด้านบัญชีและ ERP Configuration ซึ่ง Accounting Team เป็นเจ้าของ Process",
    desc:"กระบวนการปิดบัญชีสิ้นปีใน NAV ล้มเหลว ทำให้ไม่สามารถเปิด Fiscal Year ใหม่ได้ เกิดขึ้นเพียงปีละครั้งแต่กระทบทั้งองค์กร มักเกิดจาก Unposted Entries หรือ Unbalanced Accounts",
    contact:{slack:"#accounting-team",email:"accounting@company.com",lead:"นาง ส. รับเงินดี",phone:"ext. 2101"},
    steps:["ตรวจสอบ Unposted Journal Entries ทั้งหมด","ดู Trial Balance ว่า Balance หรือไม่","ตรวจสอบ Fixed Asset ว่า Depreciation ครบ","Run Year-End Closing Process ในโหมด Test ก่อน","แจ้ง CFO และ External Auditor"]
  },

  // ── SYSTEM ANALYST ──────────────────────────────────────────
  {
    code:"Business Logic Error", title:"ระบบคำนวณผิดพลาด (Business Logic)",
    team:"System Analyst", teamClass:"sa", teamFull:"ทีม System Analyst",
    confidence:90, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"คำนวณผิด",d:"User รายงานผลลัพธ์ไม่ถูกต้อง"},{k:"Logic Error",d:"ศัพท์เทคนิค"},{k:"Wrong result",d:"ผลลัพธ์ผิด"},{k:"ราคาผิด",d:"ตัวอย่างที่พบบ่อย"}],
    whyTeam:"SA เป็นเจ้าของ Business Requirement และ Logic ของระบบ รับผิดชอบวิเคราะห์และแก้ไข Business Rule ที่ไม่ถูกต้อง",
    desc:"ผลลัพธ์ที่ระบบแสดงไม่ถูกต้องตาม Business Rule เช่น คำนวณราคา, ส่วนลด หรือเงื่อนไขทางธุรกิจผิดพลาด",
    contact:{slack:"#sa-team",email:"sa@company.com",lead:"นาย พ. วิเคราะห์เก่ง",phone:"ext. 3101"},
    steps:["รวบรวม Test Case และ Expected Result","เปรียบเทียบกับ BRD","วิเคราะห์ Logic ในโค้ดหรือ Stored Procedure","ออก Change Request แก้ไข Business Rule"]
  },
  {
    code:"Workflow ค้าง / Stuck", title:"Workflow หรือ Approval Process ค้างอยู่",
    team:"System Analyst", teamClass:"sa", teamFull:"ทีม System Analyst",
    confidence:84, confLevel:"h", priority:"medium", freq:"common",
    keywords:[{k:"Workflow",d:"กระบวนการอนุมัติ"},{k:"Stuck",d:"ค้างอยู่ในขั้นตอน"},{k:"อนุมัติไม่ได้",d:"User ทำต่อไม่ได้"},{k:"Approval",d:"การอนุมัติ"}],
    whyTeam:"SA ออกแบบและดูแล Workflow Engine และ Approval Matrix เมื่อ Workflow ผิดพลาดต้องวิเคราะห์ Spec และ Config",
    desc:"คำร้องหรือเอกสารค้างอยู่ใน Workflow โดยไม่เคลื่อนไปข้างหน้า อาจเกิดจาก Approver ไม่มีสิทธิ์, Config ผิด หรือ Bug ใน Workflow Engine",
    contact:{slack:"#sa-team",email:"sa@company.com",lead:"นาย พ. วิเคราะห์เก่ง",phone:"ext. 3101"},
    steps:["ตรวจสอบ Workflow Config และ Approver Matrix","ดู Log ของ Workflow Engine","ตรวจสิทธิ์ Approver ปัจจุบัน","Manual Approve หรือ Bypass หากเร่งด่วน"]
  },
  {
    code:"Permission / Access Error", title:"สิทธิ์การเข้าถึงผิดพลาด",
    team:"System Analyst", teamClass:"sa", teamFull:"ทีม System Analyst",
    confidence:89, confLevel:"h", priority:"medium", freq:"common",
    keywords:[{k:"Permission",d:"สิทธิ์การเข้าถึง"},{k:"Access Denied",d:"ข้อความ Error ที่เห็น"},{k:"ไม่มีสิทธิ์",d:"คำไทยที่ User ใช้"},{k:"Role",d:"ตำแหน่งหรือบทบาทผู้ใช้"}],
    whyTeam:"SA ดูแล Access Matrix และ Role-Based Access Control ของ Application เป็นผู้กำหนด Permission ตาม Business Process",
    desc:"ผู้ใช้ไม่สามารถเข้าถึงเมนูหรือฟังก์ชันที่ควรมีสิทธิ์ได้ หรือเห็นข้อมูลที่ไม่ควรเห็น",
    contact:{slack:"#sa-team",email:"sa@company.com",lead:"นาย พ. วิเคราะห์เก่ง",phone:"ext. 3101"},
    steps:["ตรวจสอบ Role/Permission ของ User","เปรียบเทียบกับ Access Matrix","แก้ไข Permission ผ่าน Admin Panel","บันทึก Log การเปลี่ยนแปลง"]
  },
  // RARE — System Analyst
  {
    code:"Database Deadlock (Application)", title:"Application เกิด Deadlock บ่อยผิดปกติ",
    team:"System Analyst", teamClass:"sa", teamFull:"ทีม System Analyst",
    confidence:78, confLevel:"m", priority:"high", freq:"rare",
    keywords:[{k:"Deadlock",d:"การล็อกกันเองของ Transaction"},{k:"Transaction timeout",d:"Transaction ใช้เวลานานจนเกิน Limit"},{k:"Lock wait",d:"รอ Lock จาก Transaction อื่น"},{k:"Concurrency",d:"ปัญหา Multi-user access"}],
    whyTeam:"Deadlock ที่เกิดจาก Application Logic (เช่น ลำดับการ Lock Table ผิด) เป็นความรับผิดชอบของ SA ที่ต้องแก้ไข Query หรือ Transaction Order ไม่ใช่ Infra",
    desc:"Application เกิด Database Deadlock บ่อยผิดปกติเมื่อ User หลายคนใช้งานพร้อมกัน ทำให้บาง Transaction ถูก Rollback โดยอัตโนมัติ เกิดขึ้นไม่บ่อยแต่ยากต่อการวินิจฉัย",
    contact:{slack:"#sa-team",email:"sa@company.com",lead:"นาย พ. วิเคราะห์เก่ง",phone:"ext. 3101"},
    steps:["รวบรวม Deadlock Graph จาก SQL Server Profiler","วิเคราะห์ Transaction ที่ชนกัน","ปรับลำดับการ Lock หรือใช้ Row-Level Locking","ทดสอบ Load Test ก่อน Deploy Fix"]
  },
  {
    code:"API Response Schema Mismatch", title:"API ส่ง Response ผิด Schema กะทันหัน",
    team:"System Analyst", teamClass:"sa", teamFull:"ทีม System Analyst",
    confidence:80, confLevel:"m", priority:"high", freq:"rare",
    keywords:[{k:"Schema Mismatch",d:"โครงสร้างข้อมูล API เปลี่ยน"},{k:"API Breaking Change",d:"การเปลี่ยน API ที่กระทบ Client"},{k:"JSON Parse Error",d:"Client Parse ข้อมูลไม่ได้"},{k:"Integration Error",d:"ระบบเชื่อมต่อกันแล้วผิดพลาด"}],
    whyTeam:"SA เป็นเจ้าของ API Contract และ Integration Specification เมื่อ Schema เปลี่ยนโดยไม่ได้แจ้ง SA ต้องวิเคราะห์ Impact และประสานทุกฝ่าย",
    desc:"API ที่ระบบต่างๆ ใช้งานร่วมกันเกิดการเปลี่ยนแปลง Response Schema โดยไม่ได้วางแผน ทำให้ Client Application Parse ข้อมูลไม่ได้ มักเกิดเมื่อ Developer Deploy แบบ Hotfix",
    contact:{slack:"#sa-team",email:"sa@company.com",lead:"นาย พ. วิเคราะห์เก่ง",phone:"ext. 3101"},
    steps:["ตรวจสอบ API Version และ Changelog","เปรียบเทียบ Response ปัจจุบันกับ Specification","ประสาน Developer Rollback หากเป็น Breaking Change","อัปเดต API Documentation และแจ้ง Client teams"]
  },

  // ── DATA ANALYSIS ────────────────────────────────────────────
  {
    code:"ETL Failed", title:"ETL Job ล้มเหลว / Data Pipeline Error",
    team:"Data Analysis", teamClass:"data", teamFull:"ทีม Data Analysis",
    confidence:94, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"ETL",d:"Extract Transform Load กระบวนการดึงข้อมูล"},{k:"Pipeline",d:"Data Pipeline"},{k:"Data not updated",d:"ข้อมูลไม่อัปเดต"},{k:"Job failed",d:"งาน Batch ล้มเหลว"}],
    whyTeam:"ETL Pipeline คือความรับผิดชอบหลักของ Data Analysis Team ที่ดูแลการไหลของข้อมูลจาก Source ไปยัง Data Warehouse",
    desc:"ETL Pipeline ที่ดึงข้อมูลจาก Source มาเก็บใน Data Warehouse ล้มเหลว ทำให้ข้อมูลในรายงานล่าช้าหรือไม่ครบถ้วน",
    contact:{slack:"#data-analysis",email:"data-team@company.com",lead:"นาง ม. วิเคราะห์ข้อมูล",phone:"ext. 4101"},
    steps:["ตรวจสอบ ETL Job Log ใน Pipeline Tool","ดูว่า Source System ยังพร้อมหรือไม่","Re-run ETL Job สำหรับ Date ที่ล้มเหลว","แจ้ง Data Lead หาก Pipeline ล้มเหลวต่อเนื่อง"]
  },
  {
    code:"Dashboard ตัวเลขผิด", title:"Dashboard / KPI แสดงตัวเลขผิดพลาด",
    team:"Data Analysis", teamClass:"data", teamFull:"ทีม Data Analysis",
    confidence:87, confLevel:"h", priority:"high", freq:"common",
    keywords:[{k:"Dashboard",d:"หน้าแสดงผล KPI"},{k:"KPI ผิด",d:"ตัวเลขไม่ตรงกับความเป็นจริง"},{k:"ตัวเลขผิด",d:"User รายงาน"},{k:"Metric",d:"ตัวชี้วัดที่แสดงผิด"}],
    whyTeam:"Data Analysis Team เป็นเจ้าของ Dashboard, Query และ Metric Definition ทั้งหมด รับผิดชอบความถูกต้องของข้อมูลที่แสดง",
    desc:"ตัวเลข KPI หรือกราฟใน Dashboard แสดงผลผิดจากความเป็นจริง อาจเกิดจาก Query ผิด, Metric Definition เปลี่ยน หรือข้อมูล Source ผิด",
    contact:{slack:"#data-analysis",email:"data-team@company.com",lead:"นาง ม. วิเคราะห์ข้อมูล",phone:"ext. 4101"},
    steps:["รับตัวอย่างตัวเลขที่ผิดและ Expected Value","ตรวจสอบ SQL Query เบื้องหลัง Metric","เปรียบเทียบกับ Source System","แก้ไข Query และทดสอบก่อน Deploy"]
  },
  {
    code:"Duplicate Data", title:"ข้อมูลซ้ำใน Report หรือ Database",
    team:"Data Analysis", teamClass:"data", teamFull:"ทีม Data Analysis",
    confidence:86, confLevel:"h", priority:"medium", freq:"common",
    keywords:[{k:"Duplicate",d:"ข้อมูลซ้ำกัน"},{k:"ข้อมูลซ้ำ",d:"คำไทย"},{k:"Double counting",d:"นับซ้ำทำให้ตัวเลขผิด"},{k:"Reconcile",d:"กระบวนการตรวจสอบความตรงกัน"}],
    whyTeam:"Data Analysis ดูแล Data Quality และ ETL Deduplication Logic เมื่อพบข้อมูลซ้ำต้องวิเคราะห์ว่าเกิดจาก Pipeline ชั้นไหน",
    desc:"พบข้อมูลซ้ำกันในรายงานหรือใน Data Warehouse เช่น Order เดียวกันปรากฏสองครั้ง ทำให้ตัวเลขรวมผิดพลาด",
    contact:{slack:"#data-analysis",email:"data-team@company.com",lead:"นาง ม. วิเคราะห์ข้อมูล",phone:"ext. 4101"},
    steps:["Query ตรวจสอบ Duplicate ด้วย GROUP BY","ระบุสาเหตุ: เกิดจาก ETL หรือ Source","แจ้ง DBA หากต้องลบข้อมูลซ้ำใน DB","แก้ไข ETL Logic เพื่อป้องกัน"]
  },
  // RARE — Data Analysis
  {
    code:"Data Lineage Break", title:"ไม่สามารถ Trace ที่มาของข้อมูลได้ (Data Lineage Lost)",
    team:"Data Analysis", teamClass:"data", teamFull:"ทีม Data Analysis",
    confidence:72, confLevel:"m", priority:"medium", freq:"rare",
    keywords:[{k:"Data Lineage",d:"การติดตามที่มาของข้อมูล"},{k:"Source Unknown",d:"ไม่ทราบต้นทางข้อมูล"},{k:"Audit Trail",d:"ประวัติการเปลี่ยนแปลงข้อมูล"},{k:"Provenance",d:"ที่มาของข้อมูล"}],
    whyTeam:"Data Analysis Team ดูแล Data Governance และ Data Lineage Documentation เมื่อ Lineage ขาดหายต้องวิเคราะห์ Pipeline ทั้งสาย",
    desc:"ไม่สามารถ Trace ที่มาของข้อมูลในรายงานได้ว่ามาจาก Source ใด หรือผ่านการแปลงข้อมูลอย่างไร มักเกิดเมื่อมีการเพิ่ม Data Source ใหม่โดยไม่บันทึก Metadata เป็นปัญหาที่วินิจฉัยยากมาก",
    contact:{slack:"#data-analysis",email:"data-team@company.com",lead:"นาง ม. วิเคราะห์ข้อมูล",phone:"ext. 4101"},
    steps:["ตรวจสอบ ETL Job Scripts ทั้งหมดที่เกี่ยวข้อง","ดู Metadata Repository ว่ามี Mapping ที่ไหนบ้าง","Interview Developer ที่เพิ่ม Pipeline ล่าสุด","สร้าง Data Lineage Diagram ย้อนหลัง","เพิ่ม Lineage Logging ใน Pipeline"]
  },
  {
    code:"Statistical Model Output Error", title:"ผลลัพธ์ ML/Statistical Model ผิดพลาดอย่างฉับพลัน",
    team:"Data Analysis", teamClass:"data", teamFull:"ทีม Data Analysis",
    confidence:70, confLevel:"m", priority:"high", freq:"rare",
    keywords:[{k:"Model Drift",d:"โมเดลเริ่มไม่แม่นยำ"},{k:"Prediction Error",d:"ผลการทำนายผิดพลาด"},{k:"ML Model",d:"Machine Learning Model"},{k:"Forecast ผิด",d:"การพยากรณ์ผิดพลาด"}],
    whyTeam:"Data Analysis Team เป็นเจ้าของ Statistical Model และ Machine Learning Pipeline รับผิดชอบการ Monitor และ Retrain Model",
    desc:"ผลลัพธ์จาก Statistical Model หรือ ML Model เริ่มแสดงค่าที่ผิดปกติอย่างฉับพลัน อาจเกิดจาก Data Drift, Feature Pipeline เสีย หรือ Model ที่ Overfit กับข้อมูลเก่า พบไม่บ่อยแต่กระทบการตัดสินใจทางธุรกิจ",
    contact:{slack:"#data-analysis",email:"data-team@company.com",lead:"นาง ม. วิเคราะห์ข้อมูล",phone:"ext. 4101"},
    steps:["ตรวจสอบ Model Performance Metrics ย้อนหลัง","ดู Input Data Distribution ว่าเปลี่ยนไปหรือไม่","เปรียบเทียบ Feature Importance กับ Baseline","Retrain Model ด้วยข้อมูลล่าสุดหากจำเป็น","แจ้ง Business Owner ระหว่าง Investigation"]
  }
];

// Quick tags ที่แสดงก่อนค้นหา
const quickKeywords = [
  "HTTP 500","SSL Certificate","Disk Full","NAV Invoice","PR Error",
  "Budget Adjustment","Business Logic","Workflow ค้าง","ETL Failed",
  "Dashboard ผิด","Kernel Panic","Year-End Closing","Deadlock","Data Lineage"
];

// ============================================================
// TICKETS DATA — 10 ตัวอย่าง
// ============================================================
const ticketsData = [
  {
    id:"DSS-0041", title:"เข้าระบบ NAV ไม่ได้ หลัง Server Restart",
    team:"Infrastructure", teamClass:"infra",
    priority:"critical", status:"open",
    date:"13 เม.ย. 2568",
    reporter:"นาย สมศักดิ์ ใจดี",
    department:"ฝ่ายบัญชี",
    desc:"หลังจากที่ทีม IT ทำการ Restart Server เมื่อคืน วันนี้เช้าเข้าระบบ NAV ไม่ได้เลยทุกคนในฝ่าย ขึ้น Error ว่า 'Cannot connect to Microsoft SQL Server' ส่งผลให้ไม่สามารถทำงานได้เลยครับ รบกวนช่วยดูด่วนๆ เพราะต้องปิดงานบัญชีวันนี้",
    env:"Microsoft Dynamics NAV 2018 / Windows Server 2019",
    steps_repro:"1. เปิด NAV Client 2. กรอก Username/Password 3. กด Connect → Error",
    assignedTo:"นาย ก. สมชาย (Infra)",
    priority_reason:"ทั้งฝ่ายบัญชีทำงานไม่ได้"
  },
  {
    id:"DSS-0040", title:"สร้าง PR ไม่ได้ ขึ้น Error 'Approver Not Found'",
    team:"Accounting", teamClass:"acct",
    priority:"high", status:"inprogress",
    date:"13 เม.ย. 2568",
    reporter:"นาง วิไล สุขสม",
    department:"ฝ่ายจัดซื้อ",
    desc:"พยายามสร้างใบขอซื้อ (Purchase Requisition) สำหรับการจัดซื้ออุปกรณ์สำนักงาน แต่ระบบขึ้น Error ว่า 'Approver not found for this cost center' ไม่ทราบว่าต้องทำอย่างไร เพราะต้องการให้ส่งของทันสัปดาห์นี้ค่ะ",
    env:"Microsoft Dynamics NAV / Module: Purchase",
    steps_repro:"1. ไปที่ Purchase > Requisitions > New 2. กรอกข้อมูล 3. กด Submit for Approval → Error",
    assignedTo:"นาง ส. รับเงินดี (Accounting)",
    priority_reason:"กระทบแผนจัดซื้อสัปดาห์นี้"
  },
  {
    id:"DSS-0039", title:"Report ยอดขายรายวันแสดงตัวเลขผิด ต่างจากจริง 20%",
    team:"Data Analysis", teamClass:"data",
    priority:"high", status:"inprogress",
    date:"12 เม.ย. 2568",
    reporter:"นาย ธนกร มั่นคง",
    department:"ฝ่ายขาย",
    desc:"ตรวจสอบ Report ยอดขายรายวันวันที่ 11 เม.ย. พบว่าตัวเลขในรายงานแสดง 2.4 ล้านบาท แต่เมื่อนับจาก Transaction จริงในระบบ ยอดรวมอยู่ที่ 2.9 ล้านบาท ต่างกันประมาณ 20% ทีมผมต้องนำตัวเลขนี้ไปนำเสนอพรุ่งนี้เช้า รบกวนด่วนมากครับ",
    env:"Reporting System C / Power BI Dashboard",
    steps_repro:"1. เปิด Dashboard ยอดขายรายวัน 2. เลือกวันที่ 11 เม.ย. 3. ตัวเลขต่างจาก Transaction Log",
    assignedTo:"นาง ม. วิเคราะห์ข้อมูล (Data Analysis)",
    priority_reason:"ใช้ตัวเลขนำเสนอผู้บริหารพรุ่งนี้"
  },
  {
    id:"DSS-0038", title:"ระบบอนุมัติ PO ค้างอยู่ที่ขั้นตอน CFO มา 3 วันแล้ว",
    team:"System Analyst", teamClass:"sa",
    priority:"medium", status:"open",
    date:"11 เม.ย. 2568",
    reporter:"นาง พรพิมล รอดทุกข์",
    department:"ฝ่ายการเงิน",
    desc:"ได้ส่ง Purchase Order PO-2568-0234 ไปให้ CFO อนุมัติตั้งแต่วันที่ 8 เมษายน แต่ระบบยังแสดงว่ารออนุมัติอยู่ แม้ว่า CFO จะบอกว่าได้กด Approve แล้วในระบบ ทดลอง Refresh และ Logout/Login ซ้ำหลายรอบแล้วก็ยังไม่เปลี่ยน อาจเป็น Bug ของระบบ Workflow ครับ/ค่ะ",
    env:"ERP System B / Workflow Module",
    steps_repro:"1. เปิด PO-2568-0234 2. สถานะยังเป็น 'Pending CFO Approval' 3. CFO ยืนยันว่ากด Approve แล้ว",
    assignedTo:"นาย พ. วิเคราะห์เก่ง (System Analyst)",
    priority_reason:"PO รอ Vendor จัดส่งสินค้า"
  },
  {
    id:"DSS-0037", title:"SSL Certificate หมดอายุ ทำให้ระบบ Portal เข้าไม่ได้",
    team:"Infrastructure", teamClass:"infra",
    priority:"critical", status:"resolved",
    date:"10 เม.ย. 2568",
    reporter:"นาย กิตติพงษ์ ขยันทำ",
    department:"ฝ่าย IT",
    desc:"ตั้งแต่เช้าวันนี้ผู้ใช้งานรายงานว่าเข้าระบบ Portal ไม่ได้ Browser แสดงคำเตือนว่า 'Your connection is not private' พร้อม Error NET::ERR_CERT_DATE_INVALID ตรวจสอบพบว่า SSL Certificate หมดอายุเมื่อคืนเวลา 00:00 น. กระทบผู้ใช้งานทั้งองค์กรประมาณ 300+ คน",
    env:"Apache Web Server / Let's Encrypt Certificate",
    steps_repro:"1. เปิด Browser ไปที่ portal.company.com 2. Browser แจ้งเตือน Certificate Invalid",
    assignedTo:"นาย ก. สมชาย (Infra)",
    priority_reason:"ผู้ใช้ 300+ คนเข้าระบบไม่ได้"
  },
  {
    id:"DSS-0036", title:"ข้อมูลใน Dashboard ยังเป็นของเมื่อวาน ไม่ refresh",
    team:"Data Analysis", teamClass:"data",
    priority:"medium", status:"resolved",
    date:"10 เม.ย. 2568",
    reporter:"นาง สุภาวดี ใจเย็น",
    department:"ฝ่ายวางแผน",
    desc:"Dashboard ภาพรวมยอดขายที่ใช้ทุกเช้าวันนี้ยังแสดงข้อมูลของวันที่ 9 เมษายน ทั้งที่ควรจะอัปเดตเป็นข้อมูลวันที่ 10 เมษายนแล้ว ทีมวางแผนต้องใช้ข้อมูลนี้ทุกเช้าเพื่อ Morning Briefing กับผู้บริหารค่ะ",
    env:"Power BI Service / Data Warehouse",
    steps_repro:"1. เปิด Dashboard ภาพรวม 2. Last Updated แสดง 09/04/2568 08:00",
    assignedTo:"นาง ม. วิเคราะห์ข้อมูล (Data Analysis)",
    priority_reason:"ใช้ Morning Briefing ประจำวัน"
  },
  {
    id:"DSS-0035", title:"Budget Adjustment ปรับงบไม่ได้ ขึ้น Period Locked",
    team:"Accounting", teamClass:"acct",
    priority:"high", status:"open",
    date:"9 เม.ย. 2568",
    reporter:"นาย ประสงค์ ตั้งใจดี",
    department:"ฝ่ายงบประมาณ",
    desc:"ต้องการโอนงบประมาณจาก Cost Center IT มายัง Cost Center Marketing จำนวน 500,000 บาท แต่ระบบขึ้น Error ว่า 'Posting to closed period is not allowed' ทั้งที่ยังอยู่ในเดือน เมษายน 2568 ซึ่งไม่น่าจะปิดแล้ว กรุณาช่วยตรวจสอบครับ",
    env:"Microsoft Dynamics NAV / Finance Module",
    steps_repro:"1. Finance > Budget > Adjustment 2. กรอกข้อมูลโอนงบ 3. กด Post → Error Closed Period",
    assignedTo:"นาง ส. รับเงินดี (Accounting)",
    priority_reason:"ต้องใช้งบก่อนสิ้นไตรมาส"
  },
  {
    id:"DSS-0034", title:"User ใหม่ไม่เห็นเมนู 'การอนุมัติ' หลังได้รับสิทธิ์",
    team:"System Analyst", teamClass:"sa",
    priority:"medium", status:"inprogress",
    date:"8 เม.ย. 2568",
    reporter:"นาง ปิยาภรณ์ หัวใจดี",
    department:"ฝ่ายทรัพยากรบุคคล",
    desc:"พนักงานใหม่ชื่อ นาย ชัชวาล เพิ่งเริ่มงาน HR Manager ได้รับ Account ในระบบแล้ว แต่เมื่อ Login เข้าไปไม่เห็นเมนู 'การอนุมัติ' ซึ่งจำเป็นต้องใช้งานในหน้าที่ ทาง IT บอกว่าได้ Add Role HR_Manager แล้ว แต่เมนูก็ยังไม่ขึ้นค่ะ",
    env:"ERP System A / Role Management",
    steps_repro:"1. Login ด้วย Account ใหม่ 2. เมนู 'การอนุมัติ' ไม่แสดง 3. Role HR_Manager ถูก Assign แล้ว",
    assignedTo:"นาย พ. วิเคราะห์เก่ง (System Analyst)",
    priority_reason:"HR Manager ไม่สามารถทำงานได้"
  },
  {
    id:"DSS-0033", title:"Disk ใกล้เต็มบน App Server เหลือ 8% แล้ว",
    team:"Infrastructure", teamClass:"infra",
    priority:"high", status:"resolved",
    date:"7 เม.ย. 2568",
    reporter:"นาย วรพล มอนิเตอร์",
    department:"ฝ่าย IT Operations",
    desc:"Monitoring Alert แจ้งเตือนว่า Disk บน App Server 1 (srv-app-01) เหลือพื้นที่เพียง 8% (ประมาณ 40GB จาก 500GB) ตรวจสอบพบว่า Application Log สะสมมา 6 เดือนโดยไม่มีการล้าง หากไม่แก้ไขภายใน 48 ชั่วโมง ระบบอาจหยุดทำงาน",
    env:"Linux CentOS 7 / Apache + Tomcat",
    steps_repro:"1. ตรวจสอบ df -h บน srv-app-01 2. พบ /opt/logs ใช้พื้นที่ 380GB",
    assignedTo:"นาย ก. สมชาย (Infra)",
    priority_reason:"อีก 48 ชั่วโมงอาจหยุดทำงาน"
  },
  {
    id:"DSS-0032", title:"Goods Receipt บันทึกไม่ได้ จำนวนเกิน PO",
    team:"Accounting", teamClass:"acct",
    priority:"medium", status:"open",
    date:"6 เม.ย. 2568",
    reporter:"นาย อภิชัย ซื่อสัตย์",
    department:"ฝ่ายคลังสินค้า",
    desc:"รับสินค้าจาก Vendor มาแล้วแต่บันทึก Goods Receipt ไม่ได้ ระบบขึ้นว่า 'Quantity received exceeds PO quantity' ทั้งที่ฝ่ายจัดซื้อแจ้งว่าได้มีการแก้ไข PO ให้เพิ่มจำนวนแล้ว แต่ระบบอาจยังไม่อัปเดต สินค้าวางรอในคลังอยู่ครับ ต้องการบันทึกด่วน",
    env:"Microsoft Dynamics NAV / Warehouse Management",
    steps_repro:"1. Warehouse > GR > New 2. อ้างอิง PO-2568-0198 3. กรอกจำนวน 150 units 4. Error: exceeds PO qty 100",
    assignedTo:"นาง ส. รับเงินดี (Accounting)",
    priority_reason:"สินค้าค้างในคลัง รอบันทึกเข้าระบบ"
  }
];

// ============================================================
// PAGE NAVIGATION
// ============================================================
function switchPage(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  if (el) el.classList.add('active');
  const titles = { search:'ค้นหาผู้รับผิดชอบ', tickets:'คำร้องทั้งหมด', report:'รายงานสรุป' };
  const btnLabels = { search:'+ เพิ่มกฎใหม่', tickets:'+ สร้างคำร้องใหม่', report:'ส่งออก PDF' };
  document.getElementById('bcCur').textContent = titles[page] || page;
  document.getElementById('topbarBtn').textContent = btnLabels[page] || '';
  if (page === 'report') setTimeout(renderCharts, 100);
}

function topbarAction() {
  const cur = document.querySelector('.page.active')?.id?.replace('page-','');
  if (cur === 'tickets') openNewTicket();
  else if (cur === 'report') alert('กำลังส่งออก PDF...');
}

// ============================================================
// SEARCH PAGE
// ============================================================
function init() {
  const c = document.getElementById('quickTags');
  quickKeywords.forEach(kw => {
    const el = document.createElement('div');
    el.className = 'quick-tag';
    el.textContent = kw;
    el.onclick = () => { document.getElementById('searchInput').value = kw; doSearch(); };
    c.appendChild(el);
  });
  document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  renderTickets(ticketsData);
}

function doSearch() {
  const q   = document.getElementById('searchInput').value.trim().toLowerCase();
  const team = document.getElementById('teamSelect').value;
  const pri  = document.getElementById('prioritySelect').value;
  const freq = document.getElementById('freqSelect').value;

  let res = knowledgeBase.filter(item => {
    const mt = !q || item.code.toLowerCase().includes(q) || item.title.toLowerCase().includes(q) ||
               item.desc.toLowerCase().includes(q) || item.team.toLowerCase().includes(q) ||
               item.keywords.some(k => k.k.toLowerCase().includes(q));
    const mTeam = !team || item.team === team;
    const mPri  = !pri  || item.priority === pri;
    const mFreq = !freq || item.freq === freq;
    return mt && mTeam && mPri && mFreq;
  });
  res.sort((a,b) => b.confidence - a.confidence);

  document.getElementById('defaultState').style.display    = 'none';
  document.getElementById('resultsSection').style.display  = res.length ? 'block' : 'none';
  document.getElementById('emptyState').style.display      = res.length ? 'none' : 'block';
  document.getElementById('resultCount').textContent       = res.length;

  const list = document.getElementById('cardList');
  list.innerHTML = '';
  res.forEach((item, i) => list.appendChild(buildKbCard(item, i)));
  window._kbResults = res;
}

function clearSearch() {
  ['searchInput','teamSelect','prioritySelect','freqSelect'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('resultsSection').style.display = 'none';
  document.getElementById('emptyState').style.display     = 'none';
  document.getElementById('defaultState').style.display   = 'block';
}

function buildKbCard(item, i) {
  const div = document.createElement('div');
  const confMap = {h:'conf-h',m:'conf-m',l:'conf-l'};
  const confLbl = {h:'✓ แม่นยำสูง',m:'~ ปานกลาง',l:'? ต่ำ'};
  const priMap  = {critical:'pri-critical',high:'pri-high',medium:'pri-medium',low:'pri-low'};
  const priLbl  = {critical:'⚠ วิกฤต',high:'↑ สูง',medium:'→ กลาง',low:'↓ ต่ำ'};
  div.className = `kb-card team-${item.teamClass}`;

  const kwHtml = item.keywords.map(k =>
    `<div class="kw-tag"><strong>${k.k}</strong> — ${k.d}</div>`
  ).join('');
  const rareTag = item.freq === 'rare' ? '<span class="kb-card-rare">⭐ พบไม่บ่อย</span>' : '';

  div.innerHTML = `
    <div class="kb-card-top">
      <div class="kb-card-left">
        <span class="kb-card-code">${item.code}</span>
        ${rareTag}
        <div class="kb-card-title">${item.title}</div>
      </div>
      <span class="confidence-badge ${confMap[item.confLevel] || 'conf-h'}">${confLbl[item.confLevel] || ''} ${item.confidence}%</span>
    </div>
    <div class="kb-card-badges">
      <span class="team-pill ${item.teamClass}">→ ${item.team}</span>
      <span class="pri-pill ${priMap[item.priority]}">${priLbl[item.priority]}</span>
    </div>
    <div class="kb-card-desc">${item.desc}</div>
    <div class="kb-card-keywords">${kwHtml}</div>
    <div class="kb-card-footer">
      <span class="kb-card-steps">ขั้นตอน: ${item.steps.length} ขั้นตอน</span>
      <div class="kb-card-actions">
        <button class="btn-detail" onclick="openKb(${i},event)">ดูรายละเอียด</button>
        <button class="btn-assign" onclick="event.stopPropagation();alert('ส่งต่อ ${item.team} เรียบร้อย!')">ส่งต่อ →</button>
      </div>
    </div>`;
  return div;
}

// ============================================================
// KB MODAL
// ============================================================
function openKb(i, e) {
  if (e) e.stopPropagation();
  const item = (window._kbResults || [])[i];
  if (!item) return;
  document.getElementById('kbCode').textContent  = item.code;
  document.getElementById('kbTitle').textContent = item.title;
  const priLblFull = {critical:'⚠ วิกฤต (Critical)',high:'↑ สูง (High)',medium:'→ กลาง (Medium)',low:'↓ ต่ำ (Low)'};
  const freqLbl    = {common:'พบบ่อยทั่วไป',rare:'⭐ พบไม่บ่อย — ต้องการความระมัดระวังพิเศษ'};
  const stepsHtml  = item.steps.map((s,j) => `<div class="step-item"><span class="step-n">${j+1}.</span><span>${s}</span></div>`).join('');
  const kwHtml2    = item.keywords.map(k =>
    `<div class="kw-explain-item"><div class="kw-key">${k.k}</div><div class="kw-desc">${k.d}</div></div>`
  ).join('');
  document.getElementById('kbBody').innerHTML = `
    <div class="ms">
      <div class="ms-label">ทีมที่รับผิดชอบ</div>
      <div class="ms-team-name">${item.teamFull}</div>
    </div>
    <div class="why-box">
      <div class="why-box-title">🤔 ทำไมทีมนี้ถึงรับผิดชอบ?</div>
      <div class="why-box-text">${item.whyTeam}</div>
    </div>
    <div class="ms">
      <div class="ms-label">Keyword สำคัญที่บ่งชี้</div>
      <div class="kw-explain">${kwHtml2}</div>
    </div>
    <div class="ms">
      <div class="ms-label">ความเร่งด่วน / ความถี่</div>
      <div class="ms-value">${priLblFull[item.priority] || item.priority} &nbsp;|&nbsp; ${freqLbl[item.freq] || item.freq}</div>
    </div>
    <div class="ms">
      <div class="ms-label">คำอธิบาย</div>
      <div class="ms-value" style="font-size:13px;line-height:1.65;color:var(--text-secondary)">${item.desc}</div>
    </div>
    <div class="ms">
      <div class="ms-label">ข้อมูลการติดต่อ</div>
      <div class="contact-grid">
        <div class="contact-item"><div class="contact-lbl">Slack</div><div class="contact-val">${item.contact.slack}</div></div>
        <div class="contact-item"><div class="contact-lbl">Email</div><div class="contact-val">${item.contact.email}</div></div>
        <div class="contact-item"><div class="contact-lbl">หัวหน้าทีม</div><div class="contact-val">${item.contact.lead}</div></div>
        <div class="contact-item"><div class="contact-lbl">ต่อภายใน</div><div class="contact-val">${item.contact.phone}</div></div>
      </div>
    </div>
    <div class="ms" style="margin-bottom:0">
      <div class="ms-label">ขั้นตอนที่แนะนำ</div>
      <div class="steps-list">${stepsHtml}</div>
    </div>`;
  document.getElementById('kbModal').classList.add('open');
}
function closeKb(e) { if (e.target === document.getElementById('kbModal')) closeKbDirect(); }
function closeKbDirect() { document.getElementById('kbModal').classList.remove('open'); }
function assignFromKb() { closeKbDirect(); alert('ส่งต่อทีมเรียบร้อยแล้ว! ระบบบันทึก Log ไว้แล้ว'); }

// ============================================================
// TICKETS PAGE
// ============================================================
const teamClassMap = {Infrastructure:'infra',Accounting:'acct','System Analyst':'sa','Data Analysis':'data'};

function renderTickets(data) {
  const list = document.getElementById('ticketList');
  if (!list) return;
  list.innerHTML = '';
  data.forEach(tk => {
    const row = document.createElement('div');
    const priMap  = {critical:'pri-critical',high:'pri-high',medium:'pri-medium',low:'pri-low'};
    const priLbl  = {critical:'⚠ วิกฤต',high:'↑ สูง',medium:'→ กลาง',low:'↓ ต่ำ'};
    const stMap   = {open:'status-open',inprogress:'status-inprogress',resolved:'status-resolved',closed:'status-closed'};
    const stLbl   = {open:'เปิดอยู่',inprogress:'กำลังดำเนินการ',resolved:'แก้ไขแล้ว',closed:'ปิดแล้ว'};
    const tcls    = teamClassMap[tk.team] || 'infra';
    row.className = `ticket-row`;
    row.dataset.status = tk.status;
    row.dataset.title  = tk.title.toLowerCase();
    row.innerHTML = `
      <div class="tk-key">${tk.id}</div>
      <div><div class="tk-title">${tk.title}</div><div class="tk-desc">แจ้งโดย ${tk.reporter} · ${tk.department}</div></div>
      <div><span class="tk-team-pill team-pill ${tcls}">${tk.team}</span></div>
      <div><span class="pri-pill ${priMap[tk.priority]}">${priLbl[tk.priority]}</span></div>
      <div><span class="status-pill ${stMap[tk.status]}">${stLbl[tk.status]}</span></div>
      <div class="tk-date">${tk.date}</div>`;
    row.onclick = () => openTicket(tk);
    list.appendChild(row);
  });
}

function filterTickets(status, el) {
  document.querySelectorAll('.tftab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.ticket-row').forEach(r => {
    r.classList.toggle('hidden', status !== 'all' && r.dataset.status !== status);
  });
}

function searchTickets(q) {
  const ql = q.toLowerCase();
  document.querySelectorAll('.ticket-row').forEach(r => {
    r.classList.toggle('hidden', ql && !r.dataset.title.includes(ql));
  });
}

function openNewTicket() { alert('ฟีเจอร์สร้างคำร้องใหม่ — เปิดตัวเร็วๆ นี้'); }

function openTicket(tk) {
  const stMap  = {open:'status-open',inprogress:'status-inprogress',resolved:'status-resolved'};
  const stLbl  = {open:'เปิดอยู่',inprogress:'กำลังดำเนินการ',resolved:'แก้ไขแล้ว'};
  const priLbl = {critical:'⚠ วิกฤต (Critical)',high:'↑ สูง (High)',medium:'→ กลาง (Medium)',low:'↓ ต่ำ (Low)'};
  const tcls   = teamClassMap[tk.team] || 'infra';
  document.getElementById('tkCode').textContent  = tk.id;
  document.getElementById('tkTitle').textContent = tk.title;
  document.getElementById('tkBody').innerHTML = `
    <div class="ms">
      <div class="ms-label">ข้อความจาก User</div>
      <div class="tk-user-msg"><div class="tk-user-text">${tk.desc}</div></div>
    </div>
    <div class="tk-meta-grid">
      <div class="tk-meta-item"><div class="tk-meta-lbl">ผู้แจ้ง</div><div class="tk-meta-val">${tk.reporter}</div></div>
      <div class="tk-meta-item"><div class="tk-meta-lbl">ฝ่าย</div><div class="tk-meta-val">${tk.department}</div></div>
      <div class="tk-meta-item"><div class="tk-meta-lbl">ทีมรับผิดชอบ</div><div class="tk-meta-val"><span class="team-pill ${tcls}">${tk.team}</span></div></div>
      <div class="tk-meta-item"><div class="tk-meta-lbl">ผู้รับมอบหมาย</div><div class="tk-meta-val">${tk.assignedTo}</div></div>
      <div class="tk-meta-item"><div class="tk-meta-lbl">สถานะ</div><div class="tk-meta-val"><span class="status-pill ${stMap[tk.status]}">${stLbl[tk.status]}</span></div></div>
      <div class="tk-meta-item"><div class="tk-meta-lbl">ความเร่งด่วน</div><div class="tk-meta-val">${priLbl[tk.priority]}</div></div>
    </div>
    <div class="ms">
      <div class="ms-label">สภาพแวดล้อม</div>
      <div class="ms-value" style="font-family:'IBM Plex Mono',monospace;font-size:12px;background:var(--bg-page);padding:8px 12px;border-radius:8px;color:var(--text-secondary)">${tk.env}</div>
    </div>
    <div class="ms">
      <div class="ms-label">ขั้นตอนที่ทำให้เกิดปัญหา</div>
      <div class="ms-value" style="font-size:13px;line-height:1.7;color:var(--text-secondary)">${tk.steps_repro}</div>
    </div>
    <div class="note-box">
      <strong>เหตุผลความเร่งด่วน:</strong> ${tk.priority_reason}
    </div>`;
  document.getElementById('ticketModal').classList.add('open');
}
function closeTk(e) { if (e.target === document.getElementById('ticketModal')) closeTkDirect(); }
function closeTkDirect() { document.getElementById('ticketModal').classList.remove('open'); }

// ============================================================
// REPORT CHARTS
// ============================================================
let chartsRendered = false;
function renderCharts() {
  if (chartsRendered) return;
  chartsRendered = true;

  // Chart 1: Tickets per team (Bar)
  new Chart(document.getElementById('chartTeam'), {
    type: 'bar',
    data: {
      labels: ['Infrastructure','Accounting','System Analyst','Data Analysis'],
      datasets: [{
        label: 'จำนวน Ticket',
        data: [4, 3, 2, 1],
        backgroundColor: ['#4f86f7','#f59e0b','#10b981','#a855f7'],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` ${ctx.raw} Ticket` } } },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color:'#f1f5f9' } },
        x: { grid: { display: false } }
      }
    }
  });

  // Chart 2: Status (Doughnut)
  new Chart(document.getElementById('chartStatus'), {
    type: 'doughnut',
    data: {
      labels: ['เปิดอยู่','กำลังดำเนินการ','แก้ไขแล้ว'],
      datasets: [{ data: [4,3,3], backgroundColor: ['#f59e0b','#4f86f7','#10b981'], borderWidth: 0 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } } }
    }
  });

  // Chart 3: Priority (Bar horizontal)
  new Chart(document.getElementById('chartPriority'), {
    type: 'bar',
    data: {
      labels: ['วิกฤต','สูง','กลาง','ต่ำ'],
      datasets: [{
        data: [2, 4, 3, 1],
        backgroundColor: ['#ef4444','#f59e0b','#6366f1','#10b981'],
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color:'#f1f5f9' } }, y: { grid: { display: false } } }
    }
  });
}

// ============================================================
// BOOT
// ============================================================
init();

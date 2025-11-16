// calculateAge.js
// ✅ Library คำนวณอายุจากวันเกิด (รองรับปีอธิกสุรทิน, input: YYYY-MM-DD)
// © 2025 Ledphong [2025-11-16]

function calculateAge(birthDateString) {
  const today = new Date();
  const birthDate = new Date(birthDateString);

  if (isNaN(birthDate.getTime())) {
    throw new Error("Invalid date format. Use YYYY-MM-DD");
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  let thisYearBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

  // ✅ ตรวจสอบกรณีเกิดวันที่ 29 กุมภาพันธ์
  if (birthDate.getMonth() === 1 && birthDate.getDate() === 29) {
    // ถ้าปีนี้ไม่ใช่ leap year → ใช้ 28 ก.พ. แทน
    if (!isLeapYear(today.getFullYear())) {
      thisYearBirthday = new Date(today.getFullYear(), 1, 28);
    }
  }

  // ✅ ถ้าวันเกิดปีนี้ยังไม่ถึง → ลดย้อนอายุลง 1
  if (today < thisYearBirthday) {
    age--;
  }

  return age;
}

// ✅ ฟังก์ชันตรวจสอบ leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// ✅ Export แบบ Global เพื่อเรียกใช้ใน HTML
window.calculateAge = calculateAge;

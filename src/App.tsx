// App: ขอรายการจาก API แล้วแสดงผล
//
// CP2 ใช้ useQuery แทน useEffect และ state 3 ตัว
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx

import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { listAvailable } from "./domain/borrowRules";
import { AddForm } from "./components/AddForm"; // CP3: เพิ่ม
import { EquipmentList } from "./components/EquipmentList";

export default function App() {
  // useQuery ดูแลข้อมูล สถานะโหลด และ error ให้
  const { data: items, isPending, error } = useQuery({
    queryKey: ["items"], // ชื่อของข้อมูลใน cache
    queryFn: getItems, // ฟังก์ชันที่ใช้ดึง
  });

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      {isPending ? (
        // กำลังโหลด
        <p>กำลังโหลด...</p>
      ) : error ? (
        // ผิดพลาด
        <p role="alert">{error.message}</p>
      ) : (
        // สำเร็จ
        <>
          <AddForm /> {/* CP3: เพิ่ม */}
          <p>
            มีอุปกรณ์ {items.length} รายการ · ว่าง {listAvailable(items).length}
          </p>
          <EquipmentList items={items} />
        </>
      )}
    </main>
  );
}
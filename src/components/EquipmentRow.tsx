// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { borrowRequest, returnRequest, removeRequest } from "../api";
import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const free = item.status === "available";
  const queryClient = useQueryClient();

  // สำเร็จแล้วให้ดึงรายการใหม่
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["items"] });

  const borrow = useMutation({ mutationFn: borrowRequest, onSuccess: refresh });
  const giveBack = useMutation({ mutationFn: returnRequest, onSuccess: refresh });
  const remove = useMutation({ mutationFn: removeRequest, onSuccess: refresh });

  const error = borrow.error ?? giveBack.error ?? remove.error;

  return (
    <li className={free ? "row free" : "row busy"}>
      {item.name} · {free ? "ว่าง" : `${item.borrowedBy ?? "-"}ยืม`}
      {free ? (
        <button type="button" disabled={borrow.isPending} onClick={() => borrow.mutate(item.id)}>
          ยืม
        </button>
      ) : (
        <button type="button" disabled={giveBack.isPending} onClick={() => giveBack.mutate(item.id)}>
          คืน
        </button>
      )}
      <button type="button" disabled={remove.isPending} onClick={() => remove.mutate(item.id)}>
        ลบ
      </button>
      {error && <span role="alert">{error.message}</span>}
    </li>
  );
}
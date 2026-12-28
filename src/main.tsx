// จุดเริ่มของแอป (จาก template ของ Vite)
// CP2: สร้าง const queryClient = new QueryClient() นอก component
//      แล้วครอบ <App /> ด้วย <QueryClientProvider client={queryClient}>

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // เพิ่ม
import './index.css'
import App from './App.tsx'

// เพิ่ม: ที่เก็บ cache สร้างครั้งเดียวนอก component
const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* เพิ่ม: ครอบ App เพื่อให้ใช้ useQuery ได้ */}
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
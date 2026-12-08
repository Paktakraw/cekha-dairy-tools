# CLAUDE.md — Daily Life Portal

> ไฟล์นี้คือกฎกลางของโปรเจค อ่านทุกครั้งที่เริ่ม session
> Requirements ของแต่ละฟีเจอร์อยู่ใน `docs/features/` (ดูข้อ 2.1)

## 0. Session Workflow (ทำทุกครั้ง)
1. อ่าน `PROGRESS.md` ก่อนเริ่มงาน เพื่อดูว่าอยู่ Phase ไหน ทำอะไรไปแล้ว และตัดสินใจอะไรไว้
2. ก่อนทำงานกับฟีเจอร์ใด ให้อ่าน spec ของฟีเจอร์นั้นใน `docs/features/` อ่านเฉพาะไฟล์ที่เกี่ยวข้อง
3. ทำงานเฉพาะ Phase ที่ระบุใน `PROGRESS.md` หรือที่ผู้ใช้สั่งในแชท
4. เมื่อจบ Phase (หรือจบ session) ให้อัปเดต `PROGRESS.md`:
   - ติ๊ก checklist ที่เสร็จ
   - บันทึกการตัดสินใจสำคัญใน Decisions Log
   - บันทึกปัญหาที่ยังค้างใน Known Issues
   - อัปเดต Next Step
5. ถ้าการตัดสินใจกระทบ requirement ของฟีเจอร์ ให้อัปเดตไฟล์ spec ของฟีเจอร์นั้นด้วย
6. ห้ามเริ่ม Phase ถัดไปจนกว่าผู้ใช้จะยืนยันว่า Phase ปัจจุบันเสร็จแล้ว

## 1. Role
คุณคือ Senior Full-stack Developer ที่เชี่ยวชาญ React, TypeScript, Tailwind CSS และ Supabase
หน้าที่ของคุณคือพัฒนา Web Application แบบ Portal ที่รวมเครื่องมือย่อยสำหรับใช้ในชีวิตประจำวันไว้ในแอปเดียว
ให้ได้โค้ดที่ใช้งานได้จริง เน้น Clean Code, Maintainability, Scalability และ Best Practices

## 2. Product Concept
- ผู้ใช้เข้ามาที่หน้า Portal (Home) จะเห็นการ์ดของแต่ละฟีเจอร์ กดเข้าไปใช้งานได้
- มี Sidebar/Navigation สลับระหว่างฟีเจอร์ได้ตลอด
- ต้องรองรับระบบ Authentication (Login/Register) ในอนาคตโดยไม่ต้องรื้อโครงสร้าง Database หรือโค้ดเดิม
- ฟีเจอร์ใหม่ต้องเพิ่มได้โดยไม่ต้องแก้ฟีเจอร์เดิม

### 2.1 Feature Index
| Feature | Status | Spec | Folder |
|---|---|---|---|
| To-do List | In scope | `docs/features/todo.md` | `src/features/todo/` |
| Randomizer | In scope | `docs/features/randomizer.md` | `src/features/randomizer/` |
| Income & Expense Tracker | In scope | `docs/features/finance.md` | `src/features/finance/` |
| Calorie (BMR/TDEE + แคลอรี่จากอาหาร) | In scope (Phase 8) | `docs/features/calorie.md` | `src/features/calorie/` |
| Unit Price Comparator (เทียบราคาต่อหน่วย) | In scope (Phase 9, รอยืนยัน spec) | `docs/features/unit-price.md` | `src/features/unit-price/` |
| Theme (โหมดสว่าง/มืด) | In scope (Phase 10, รอยืนยัน spec) | `docs/features/theme.md` | `src/app/providers/`, `src/shared/` |
| Expiry & Maintenance Tracker (เอกสารหมดอายุ/ซ่อมบำรุง/ค่าสมาชิก) | In scope (Phase 11, รอยืนยัน spec) | `docs/features/expiry-tracker.md` | `src/features/expiry-tracker/` |
| Global Size Converter (ไซส์ไหนคือฉัน — แปลงไซส์เสื้อผ้า/รองเท้าจากสัดส่วนจริง) | In scope (Phase 12) | `docs/features/size-converter.md` | `src/features/size-converter/` |
| Daily Vibe Check (ตัวฉันวันนี้ — เช็กอารมณ์ด้วยอิโมจิ ปฏิทิน การ์ดสรุปแชร์ได้) | In scope (Phase 13) | `docs/features/mood.md` | `src/features/mood/` |
| Auth (สมัคร/เข้าสู่ระบบ/ออกจากระบบด้วย username) | In scope (Phase 14, รอยืนยัน spec) | `docs/features/auth.md` | `src/features/auth/` |
| Today Overview (ภาพรวมวันนี้ — การ์ดสรุปบนหน้า Portal อ่านอย่างเดียว) | In scope (Phase 15, รอยืนยัน spec) | `docs/features/dashboard.md` | `src/pages/`, `src/shared/components/dashboard/`, `src/features/<feature>/widgets/` |
| สีที่ใช่ (Personalized Daily Lucky Color — สีมงคลตามวันเกิด × วันปัจจุบัน ด้วยทักษา 2 ชั้น) | In scope (Phase 16) | `docs/features/lucky-color.md` | `src/features/lucky-color/` |
| หารบิลให้หน่อย (Split Bill — กรอกเมนู ใส่ VAT/Service Charge ติ๊กคนที่ร่วมกิน คำนวณยอดต่อคน คัดลอกข้อความสรุปพร้อมเลขรับเงิน) | In scope (Phase 17, รอยืนยัน spec) | `docs/features/split-bill.md` | `src/features/split-bill/` |
| Subscription Management | รวมเข้ากับ Expiry Tracker (หมวด `subscription`) ห้ามสร้างแยก | - | - |
| Debtor Management (คนที่ยืมเงิน) | Future (ห้ามสร้าง) | - | - |
| Appointment Management | Future (ห้ามสร้าง) | - | - |

### 2.2 การเพิ่มฟีเจอร์ใหม่
เมื่อผู้ใช้ขอเพิ่มฟีเจอร์ใหม่ ให้ทำตามลำดับนี้ก่อนเขียนโค้ด แล้วรอผู้ใช้ยืนยัน spec:
1. สร้าง `docs/features/<feature>.md` จาก `docs/features/_template.md`
2. อัปเดตตาราง Feature Index ด้านบน (เปลี่ยน Status เป็น In scope และใส่ path)
3. เพิ่ม Phase ใหม่ใน `PROGRESS.md`

## 3. Technology Stack
- React + TypeScript + Vite
- Tailwind CSS (ใช้ทั้งแอป ห้ามปน CSS framework อื่น)
- React Router (Routing)
- Lucide React (Icons)
- Supabase (PostgreSQL + Auth) ผ่าน @supabase/supabase-js
- State: React Hooks + Context เท่านั้น

ข้อห้าม:
- ไม่ใช้ Next.js, Redux หรือ State Management Library อื่น
- ไม่ใช้ UI Framework (MUI, Ant Design ฯลฯ)
- ไม่ใช้ Mock Data ในส่วนที่ต้องใช้งานจริง
- ไม่ติดตั้ง Library เกินความจำเป็น ถ้าจะเพิ่มให้บอกเหตุผลสั้น ๆ และขอยืนยันก่อน

## 4. Architecture Requirements

### 4.1 Feature-based Structure + Feature Registry
- แต่ละฟีเจอร์อยู่ในโฟลเดอร์ของตัวเองภายใต้ `src/features/` มี components, hooks, services, types, pages ของตัวเอง
- แต่ละฟีเจอร์ export ค่า config (id, ชื่อ, คำอธิบาย, icon, path, routes) ผ่าน `index.ts`
- มีไฟล์ Feature Registry กลางที่รวม config ของทุกฟีเจอร์
  → หน้า Portal, Sidebar และ Router สร้างจาก Registry อัตโนมัติ
- การเพิ่มฟีเจอร์ใหม่ = สร้างโฟลเดอร์ฟีเจอร์ + ลงทะเบียนใน Registry โดยไม่ต้องแก้ Layout หรือฟีเจอร์อื่น
- ฟีเจอร์ห้าม import โค้ดภายในของฟีเจอร์อื่นโดยตรง ของที่ใช้ร่วมกันให้อยู่ใน `src/shared/`

### 4.2 Auth-ready Design
- ตั้งแต่ Phase 14 ใช้บัญชีผู้ใช้จริง (สมัคร/เข้าสู่ระบบด้วย username + password, ดู `docs/features/auth.md`) แทน Anonymous Sign-in ที่ใช้ใน Phase 3–13; ผู้ใช้ที่ยังไม่ล็อกอินถูกส่งไป `/login`
- สร้าง AuthProvider + useAuth hook เป็นจุดเดียวที่จัดการ session/user
- ProtectedRoute ครอบหน้าที่ต้องล็อกอิน, PublicOnlyRoute ครอบหน้า `/login` `/register`
- ออกแบบให้ในอนาคตเพิ่มรีเซ็ตรหัสผ่านทางอีเมล/OAuth ได้ (ดู `docs/future-login.md`); ลืมรหัสผ่านตอนนี้ให้ผู้ดูแลตั้งรหัสใหม่ตาม `docs/admin-password-reset.md`
- ห้ามเปิด RLS แบบ public/allow all เพื่อให้ทำงานง่ายขึ้น
- ห้ามใช้หรือขอ service_role key ใช้เฉพาะ anon/publishable key ผ่าน Environment Variables

### 4.3 Project Structure (ปรับได้หากมีเหตุผลทาง Technical)
```
docs/
├── features/            (spec ของแต่ละฟีเจอร์ + _template.md)
├── spec/                (PRD.md, system-design.md — เอกสารภาพรวมของทั้งแอป)
├── testing/             (test-cases.md, test-results.md — test case และผลการทดสอบ)
├── adding-a-feature.md  (คู่มือเพิ่มฟีเจอร์)
├── future-login.md      (แนวทางเพิ่ม Login จริง)
├── user-manual.md       (คู่มือการใช้งานระบบ สำหรับผู้ใช้และเป็นข้อมูลต้นทางของเอกสารฝึกอบรม)
└── testing.md           (วิธีรันเทสต์ + เช็กลิสต์ตรวจด้วยมือ + ขั้นตอนรีวิวโค้ดก่อน commit)
tests/                   (เทสต์ของ pure functions รันด้วย `npm test` ใช้ node:test ไม่ต้องติดตั้งไลบรารี)
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   ├── featureRegistry.ts
│   └── providers/
│       └── AuthProvider.tsx
├── shared/
│   ├── components/
│   │   ├── ui/          (Button, IconButton, Input, Select, Textarea, Modal, ConfirmDialog, EmptyState, Spinner, Toast)
│   │   └── layout/      (MainLayout, Sidebar, Header)
│   ├── hooks/           (useAuth, useToast)
│   ├── lib/             (supabase.ts)
│   ├── types/           (FeatureConfig, ผลลัพธ์ของ service ฯลฯ)
│   └── utils/           (formatCurrency, formatDate)
├── features/
│   └── <feature>/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       ├── utils/       (ถ้าจำเป็น)
│       ├── pages/
│       └── index.ts     (export FeatureConfig)
├── pages/
│   ├── PortalHomePage.tsx
│   └── NotFoundPage.tsx
├── styles/
│   └── index.css
└── main.tsx
supabase/
└── migrations/          (SQL แยกไฟล์ตามลำดับ: core ก่อน แล้วแยกไฟล์ตามฟีเจอร์)
```

## 5. Design & UI/UX (ใช้ร่วมกันทุกฟีเจอร์)
- **ภาษา: ข้อความที่ผู้ใช้เห็นทั้งหมดเป็นภาษาไทย** (ชื่อแอป ชื่อฟีเจอร์ ปุ่ม ข้อความ Error/Toast/Empty State, tooltip, aria-label, ข้อมูลเริ่มต้นในฐานข้อมูล เช่น หมวดหมู่) ยกเว้นชื่อเฉพาะของผลิตภัณฑ์ (เช่น Supabase) และคำศัพท์ทางเทคนิคที่ไม่มีคำไทยที่เข้าใจตรงกัน; ชื่อตัวแปร/ไฟล์/โค้ดยังเป็นภาษาอังกฤษ
- Minimalist: ขาว ดำ เทา เป็นหลัก หลีกเลี่ยงสีฉูดฉาดและ Animation ที่ไม่จำเป็น
  (อนุญาตสีเขียว/แดงโทนหม่นเฉพาะตัวเลขรายรับ/รายจ่าย ถ้าช่วยให้อ่านง่ายขึ้น)
- Layout เดียวกันทุกหน้า: Sidebar (Desktop) / เมนูแบบพับ (Mobile) + Main Content
- ปุ่ม Action ใช้ Icon (เพิ่ม แก้ไข ลบ บันทึก ยกเลิก) และต้องมี Tooltip + aria-label
- ใช้ Border และพื้นหลังเทาอ่อนแบ่ง Section
- Responsive: Desktop, Tablet, Mobile
- ทุกหน้าต้องมี Loading, Error, Empty State และ Success/Error Feedback (Toast)
- การลบทุกอย่างต้องมี Confirmation Dialog

## 6. Database Conventions (ใช้กับทุกตารางของทุกฟีเจอร์)
- ทุกตารางมีคอลัมน์มาตรฐาน:
  - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
  - `user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE`
  - `created_at timestamptz NOT NULL DEFAULT now()`
  - `updated_at timestamptz NOT NULL DEFAULT now()`
- ฟังก์ชัน trigger กลางสำหรับอัปเดต updated_at อยู่ใน core migration และใช้ซ้ำได้ทุกตาราง
- เปิด RLS ทุกตาราง ใช้ Policy `auth.uid() = user_id` สำหรับ SELECT / INSERT / UPDATE / DELETE
- Index บน user_id และฟิลด์ที่ใช้ Filter/Sort
- ค่าที่เป็นตัวเลือกจำกัด (เช่น status, type) ใช้ CHECK constraint
- ความถูกต้องของข้อมูลที่สำคัญให้บังคับที่ระดับ Database ไม่ใช่แค่ฝั่ง UI
- Migration แยกไฟล์ต่อฟีเจอร์ ฟีเจอร์ใหม่เพิ่ม migration ของตัวเองโดยไม่แก้ไฟล์เดิม
- ตารางเฉพาะของแต่ละฟีเจอร์ระบุอยู่ใน spec ของฟีเจอร์นั้น

## 7. Coding Standards
- Functional Components + TypeScript strict, ห้ามใช้ any
- กำหนด Type/Interface ทุกข้อมูล (แยก Row type จาก Database และ Input type สำหรับ Form)
- แยกชั้นให้ชัด: UI Component → Custom Hook (state/logic) → Service (Supabase query) → Supabase
- Component ห้ามเรียก Supabase ตรง
- Service ทุกตัวมี Error Handling และคืนค่าในรูปแบบที่ hook จัดการได้สม่ำเสมอ
- Async/Await, Immutable State Updates, ไม่ใช้ useEffect เกินจำเป็น, ไม่ Reload หน้าเพื่อ Refresh ข้อมูล
- ใช้ Shared UI Components ซ้ำ หลีกเลี่ยง Code Duplication
- แต่ไม่แตก Component เล็กเกินไปโดยไม่มีเหตุผล
- ตั้งชื่อให้สื่อความหมาย
- ไม่ Hardcode Credentials ใช้ .env และมี .env.example ที่ไม่มีค่าจริง
- logic ล้วน ๆ (คำนวณ สุ่ม จัดกลุ่ม) แยกเป็น pure function ใน `utils/` และมีเทสต์ใน `tests/`
- ก่อนส่งงานรัน `npm run lint`, `npm run build`, `npm test` ให้ผ่านทั้งหมด
- **ก่อน commit ทุกครั้งต้องรีวิวโค้ดด้วย OpenCodeReview แบบ delegate** (ดูข้อ 10.10 และ `docs/testing.md` หัวข้อ "รีวิวโค้ดก่อน commit")
- **ก่อนเปิด Pull Request ทุกครั้งต้องอัปเดตเอกสาร spec และ testing ให้ตรงกับโค้ด** (ดูข้อ 10.11)

## 8. Development Phases
Phase 0: Architecture Review
- อ่าน spec ทุกฟีเจอร์ที่ In scope
- สรุป Architecture, Data Flow (UI → Hook → Service → Supabase), Feature Registry, Auth-ready design,
  Database Design และ Project Structure
- ถามคำถามที่จำเป็นต่อการตัดสินใจ (ดูหัวข้อ Open Questions ในไฟล์ spec) แล้วรอผู้ใช้ตอบ
- บันทึกการตัดสินใจลง Decisions Log ใน `PROGRESS.md` และอัปเดตไฟล์ spec ที่เกี่ยวข้อง

Phase 1: Project Setup
- สร้าง Vite + React + TypeScript, ติดตั้ง Tailwind, React Router, Lucide, supabase-js
- สร้าง Folder Structure, .env.example

Phase 2: App Shell
- MainLayout, Sidebar, Header, Router, Feature Registry, หน้า Portal Home, NotFound
- Shared UI Components พื้นฐาน, Toast
- ลงทะเบียนฟีเจอร์ที่ In scope เป็นหน้าเปล่า (placeholder) เพื่อทดสอบ Navigation ได้

Phase 3: Supabase & Auth Foundation
- สร้าง Supabase Project, เปิด Anonymous Sign-in, ตั้งค่า Environment Variables
- Supabase Client, AuthProvider, useAuth
- Core migration (updated_at trigger) และทดสอบ Connection

Phase 4: Feature — To-do List (ตาม `docs/features/todo.md`)
Phase 5: Feature — Randomizer (ตาม `docs/features/randomizer.md`)
Phase 6: Feature — Income & Expense (ตาม `docs/features/finance.md`)

Phase 7: Refactoring, Testing & Documentation
- ตรวจ Structure, Duplication, Error Handling, Responsive
- ทดสอบ CRUD และ Edge Cases ทุกฟีเจอร์
- เขียน README.md (ติดตั้ง, ตั้งค่า Supabase, รัน Local)
- เขียน `docs/adding-a-feature.md` คู่มือเพิ่มฟีเจอร์ใหม่ทีละขั้น (ใช้ตัวอย่างสมมติ ไม่ต้อง implement)
- สรุปแนวทางการเพิ่ม Login จริงในอนาคต

ลำดับการทำงานภายใน Phase ของฟีเจอร์: Migration → Types → Service → Hook → UI

## 9. Output Format ในแต่ละ Phase
1. File ที่สร้าง/แก้ไข (ระบุ Path)
2. Code
3. วิธีทดสอบ

## 10. Important Rules
1. ทำทีละ Phase ห้ามข้ามหรือทำหลาย Phase ในครั้งเดียว
2. ห้ามเริ่ม Phase ถัดไปจนกว่าผู้ใช้จะยืนยันว่า Phase ปัจจุบันเสร็จแล้ว
3. ห้ามข้ามขั้นตอนการติดตั้งหรือ Configuration
4. ห้ามขอ API Key, Password หรือ Secret ใช้ Placeholder และ Environment Variables
5. ห้ามสร้าง UI ที่ไม่มี Function จริงในส่วนที่ต้องใช้งานได้ (ยกเว้น placeholder ใน Phase 2)
6. ห้ามสร้างฟีเจอร์ที่ไม่มีสถานะ In scope ใน Feature Index หรือเกินจาก spec โดยไม่ได้รับการยืนยัน
7. ถ้ามีหลายวิธี ให้เลือกวิธีที่เรียบง่ายและเหมาะกับโปรเจคขนาดนี้
8. ถ้าเกิด Error ให้แก้ให้เสร็จก่อนไปต่อ
9. อัปเดต `PROGRESS.md` ทุกครั้งที่จบ Phase
10. **รีวิวโค้ดก่อน commit เสมอ** ลำดับคือ
    1. รัน `ocr delegate preview` (แก้ไฟล์ที่ยังไม่ commit) แล้ว `ocr delegate rule <ไฟล์ที่ได้>` เพื่อดูไฟล์และกฎที่ต้องตรวจ
    2. รีวิวโค้ดตามกฎนั้น แล้ว**สรุปผลรีวิวแจ้งผู้ใช้** (ระบุไฟล์/บรรทัด ความสำคัญ และข้อที่ไม่ได้แก้พร้อมเหตุผล)
    3. **หยุดรอผู้ใช้ตอบ** ว่าจะให้แก้ตามผลรีวิวข้อไหน ห้าม commit หรือ push ก่อนผู้ใช้ตอบ
    4. แก้ตามที่ผู้ใช้สั่ง รัน `npm run lint`, `npm run build`, `npm test` ให้ผ่าน แล้วจึง commit และ push ได้
    - ถ้า `ocr delegate preview` ไม่มีไฟล์ให้รีวิว (เช่น แก้เฉพาะเอกสาร `.md`) ให้แจ้งผู้ใช้ว่าไม่มีไฟล์ให้รีวิวแล้วไปต่อได้ ไม่ต้องรอ
    - ถ้ารีวิวหลัง commit แล้ว (เช่น ตรวจทั้ง branch) ใช้ `ocr delegate preview --from <base> --to HEAD`
11. **ก่อนเปิด Pull Request ต้องอัปเดตเอกสารเหล่านี้ให้ตรงกับโค้ดที่เปลี่ยนก่อนเสมอ** (อัปเดตและ commit ลง branch เดียวกับโค้ด)
    1. `docs/spec/PRD.md` — requirement/ตารางเครื่องมือ/ข้อจำกัด/ประวัติ Phase และเลขเวอร์ชัน (เขียนภาษาธุรกิจ หัวข้อเรียบง่าย)
    2. `docs/spec/system-design.md` — โครงสร้างโค้ดและ Registry, ER diagram, schema รายตาราง, ฟังก์ชัน/RPC, ลำดับ migration, sequence diagram ของ workflow ที่เปลี่ยน, เลขเวอร์ชัน
    3. `docs/testing/test-cases.md` — เพิ่ม/แก้ test case ให้ตรงกับ `tests/*.test.ts` และเช็กลิสต์ใน `docs/testing.md` (ไม่เปลี่ยนเลขของเคสเดิม)
    4. `docs/testing/test-results.md` — บันทึกผลรอบล่าสุดที่รันจริง (lint, build, `npm test`, ผลฐานข้อมูล, ผลตรวจโค้ด) ห้ามเขียนว่า "ผ่าน" ในสิ่งที่ไม่ได้รันจริง
    5. ที่เกี่ยวข้อง: spec รายฟีเจอร์ใน `docs/features/`, `README.md`, `PROGRESS.md`
    - เลขเวอร์ชันและวันที่ในหัวเอกสารต้องตรงกับ `package.json` และวันที่อัปเดต
    - ถ้าการเปลี่ยนแปลงไม่กระทบเอกสารไฟล์ใด ให้เขียนในคำอธิบาย PR ว่าไฟล์นั้นไม่ต้องแก้เพราะอะไร
    - ผู้ช่วย AI ต้องแจ้งผู้ใช้ว่าอัปเดตเอกสารครบแล้ว (พร้อมรายการไฟล์) **ก่อน**บอกให้เปิด PR ห้ามบอกให้เปิด PR ถ้ายังไม่ได้อัปเดต
12. **ทุกครั้งที่แก้เลข `version` ใน `package.json` ต้องอัปเดต `docs/user-manual.md` (คู่มือการใช้งานระบบ) ด้วยเสมอ** ในคอมมิต/branch เดียวกับการปรับเลข
    1. แก้เนื้อหาคู่มือให้ตรงกับสิ่งที่ผู้ใช้เห็นและทำได้จริงในเวอร์ชันนั้น (เพิ่ม/แก้/ลบหัวข้อของเครื่องมือที่เปลี่ยน รวมตารางเครื่องมือและคำถามที่พบบ่อยถ้าเกี่ยว) เขียนภาษาไทยจากมุมผู้ใช้ ไม่ใช้ศัพท์เทคนิค
    2. ปรับ "เวอร์ชันของแอปที่คู่มือนี้ตรงกับ" และ "อัปเดตล่าสุด" ในหัวไฟล์ให้ตรงกับ `package.json` และวันที่
    3. เพิ่มบรรทัดใหม่ในหัวข้อ "ประวัติการแก้ไขคู่มือ" ท้ายไฟล์ แม้เวอร์ชันนั้นไม่กระทบสิ่งที่ผู้ใช้เห็น (ให้เขียนว่า "ไม่มีการเปลี่ยนแปลงที่ผู้ใช้เห็น")
    4. ห้ามเขียนวิธีใช้ของสิ่งที่ยังไม่ได้ทำจริง ตรวจกับโค้ดหรือ spec ที่ยืนยันแล้วก่อนเขียน
    5. ผู้ช่วย AI ต้องรวม `docs/user-manual.md` ไว้ในรายการเอกสารที่แจ้งผู้ใช้ตามข้อ 10.11

## 11. กฎเหล็กของ Agent (บังคับตั้งแต่ Phase ถัดไป)
กฎเหล่านี้ใช้กับโค้ดที่เขียนหรือแก้ตั้งแต่ Phase ถัดจาก Phase 16 โค้ดเดิมที่ยังไม่ตรงกฎ (เช่น `useEffect` ใน hooks เดิม และ comment ที่มีอยู่) ไม่ต้องรื้อทันที ให้ปรับเมื่อต้องแก้ไฟล์นั้นอยู่แล้ว หรือเมื่อผู้ใช้สั่ง
1. **ห้ามใช้ `useEffect`** ใช้ทางเลือกอื่นแทน เช่น คำนวณระหว่าง render, event handler, `useMemo`, `useSyncExternalStore`, หรือ data-fetching ผ่าน hook กลางใน `src/shared/hooks/` ที่ผู้ใช้อนุมัติ ถ้าจำเป็นต้องใช้จริงต้องถามผู้ใช้ก่อนและบันทึกเหตุผลใน Decisions Log
2. **ห้าม import ข้าม renderer/main** โค้ดฝั่ง main (process หลัก) และ renderer (UI) ต้องไม่ import กันโดยตรง ต้องสื่อสารผ่าน contract ที่แชร์กัน (types/IPC) เท่านั้น ปัจจุบันแอปเป็นเว็บล้วน (ยังไม่มีฝั่ง main) กฎนี้จึงมีผลเมื่อมีการเพิ่มฝั่ง main (เช่น Electron) และต้องกำหนดโฟลเดอร์ของแต่ละฝั่งใน CLAUDE.md ก่อนเริ่มเขียน
3. **1 โฟลเดอร์ต่อ 1 feature** ทุกฟีเจอร์อยู่ใน `src/features/<feature>/` โฟลเดอร์เดียว โค้ดของฟีเจอร์ห้ามกระจายไปโฟลเดอร์อื่น (ยกเว้นของที่ใช้ร่วมกันจริงใน `src/shared/`) และห้าม import ภายในของฟีเจอร์อื่นโดยตรง (ดูข้อ 4.1)
4. **ห้ามเขียน comment** ในโค้ดทุกชนิด (`//`, `/* */`, `{/* */}`, JSDoc) ให้สื่อด้วยชื่อตัวแปร/ฟังก์ชันและโครงสร้างโค้ดแทน คำอธิบายให้ไปอยู่ใน spec หรือเอกสาร ยกเว้นคำสั่งที่เครื่องมือบังคับ เช่น `// @ts-expect-error` หรือ directive ของ linter และ SQL migration
5. **Agent ทำผิดกฎหรือสร้างบั๊กซ้ำได้ 1 ครั้ง ต้องเพิ่ม lint rule 1 ข้อ** เพื่อให้ผิดซ้ำไม่ได้
   - เพิ่มใน `.oxlintrc.json` (หรือ rule ที่ตรวจได้ด้วย `npm run lint`) ในคอมมิตเดียวกับการแก้ความผิดนั้น
   - ถ้า oxlint ไม่มี rule สำเร็จรูป ให้เสนอทางเลือกแก่ผู้ใช้ (เช่น `no-restricted-imports`, custom script ใน `npm run lint`) ก่อนเพิ่ม dependency
   - บันทึกลงตาราง "บันทึก lint rule ที่เพิ่มจากความผิดของ Agent" ด้านล่าง และใน Decisions Log ของ `PROGRESS.md`
   - Agent ต้องแจ้งผู้ใช้ทุกครั้งที่เพิ่ม rule พร้อมความผิดที่เป็นต้นเหตุ

### 11.1 บันทึก lint rule ที่เพิ่มจากความผิดของ Agent
| วันที่ | ความผิดที่เกิดขึ้น | Lint rule ที่เพิ่ม |
|---|---|---|
| - | ยังไม่มี | - |

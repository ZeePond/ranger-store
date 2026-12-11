"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, X, Clock, RefreshCcw, Cpu } from "lucide-react";

interface WarrantyModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function WarrantyModal({
  isOpen,
  onClose,
  isDarkMode,
}: WarrantyModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg overflow-hidden rounded-2xl border p-6 shadow-2xl ${
              isDarkMode
                ? "border-purple-500/35 bg-gradient-to-b from-[#151220] to-[#0E0C14] shadow-purple-900/40"
                : "border-purple-200 bg-white shadow-purple-900/15"
            }`}
          >
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-purple-500/35 bg-purple-500/15 text-purple-300 shadow-[0_0_15px_rgba(139,44,245,0.25)]"
                      : "border-purple-200 bg-purple-100 text-purple-600"
                  }`}
                >
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`text-lg font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                      นโยบายรับประกันไอดี
                    </h3>
                    <span className="rounded-full border border-purple-500/30 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-bold text-purple-400">
                      คุ้มครอง 3 วันเต็ม
                    </span>
                  </div>
                  <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                    มั่นใจทุกการสั่งซื้อ ดูแลหลังการขายโดยทีมงาน RANGER STORE
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className={`rounded-lg p-1.5 transition ${
                  isDarkMode
                    ? "text-slate-400 hover:bg-white/10 hover:text-white"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <div
                className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                  isDarkMode
                    ? "border-white/10 bg-[#1A1726]/90"
                    : "border-slate-200/80 bg-slate-50"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isDarkMode
                      ? "border-purple-500/30 bg-purple-500/15 text-purple-300"
                      : "border-purple-200 bg-purple-100 text-purple-600"
                  }`}
                >
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    รับประกันสินค้า 3 วันเต็มหลังกดสั่งซื้อ
                  </h4>
                  <p className={`mt-1 text-xs leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                    ไอดีทุกชิ้นสร้างด้วยระบบ API อัตโนมัติ มีความเสถียรและปลอดภัยสูง
                    ทางร้านรับประกันการใช้งานให้ทันที{" "}
                    <span className="font-bold text-purple-400">3 วันเต็ม (72 ชั่วโมง)</span>{" "}
                    นับจากเวลาที่ทำรายการสำเร็จ
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                  isDarkMode
                    ? "border-white/10 bg-[#1A1726]/90"
                    : "border-slate-200/80 bg-slate-50"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isDarkMode
                      ? "border-fuchsia-500/30 bg-fuchsia-500/15 text-fuchsia-300"
                      : "border-fuchsia-200 bg-fuchsia-100 text-fuchsia-600"
                  }`}
                >
                  <RefreshCcw className="h-4 w-4" />
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    พบปัญหา ยินดีคืนเงินเต็มจำนวน 100%
                  </h4>
                  <p className={`mt-1 text-xs leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                    หากไอดีเกิดความผิดพลาด เข้าสู่ระบบไม่ได้ หรือมีปัญหาจากระบบภายในระยะเวลารับประกัน
                    ทางร้านพร้อมดำเนินการ{" "}
                    <span className="font-bold text-fuchsia-400">คืนเงินให้เต็มจำนวน 100%</span>{" "}
                    ทันทีโดยไม่มีเงื่อนไขซับซ้อน
                  </p>
                </div>
              </div>

              <div
                className={`rounded-xl border p-4 ${
                  isDarkMode
                    ? "border-purple-500/30 bg-gradient-to-br from-purple-950/50 via-[#191528] to-[#13111C]"
                    : "border-purple-200 bg-purple-50/70"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Cpu className={`h-4 w-4 ${isDarkMode ? "text-purple-400" : "text-purple-600"}`} />
                  <span className={`text-xs font-extrabold tracking-wide ${isDarkMode ? "text-purple-300" : "text-purple-800"}`}>
                    ระบบ API คืออะไร?
                  </span>
                </div>
                <p className={`mt-1.5 text-xs leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                  คือเทคโนโลยีการสร้างและเชื่อมต่อบัญชีเกมด้วย{" "}
                  <strong className={isDarkMode ? "text-white" : "text-slate-900"}>
                    ระบบอัตโนมัติผ่านเซิร์ฟเวอร์เกมโดยตรง
                  </strong>{" "}
                  โดยไม่ผ่านการดัดแปลงตัวเกมหรือใช้โปรแกรมช่วยเล่น ทำให้ได้ไอดีที่สะอาด
                  ข้อมูลครบถ้วน ปลอดภัยสูงสุด และพร้อมส่งมอบให้คุณทันทีที่กดซื้อ
                </p>
              </div>
            </div>

            <div className="mt-5">
              <button
                onClick={onClose}
                className="w-full rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] py-2.5 text-sm font-bold text-white shadow-md shadow-purple-600/25 transition hover:brightness-110 active:scale-[0.99]"
              >
                รับทราบและเข้าใจเงื่อนไข
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
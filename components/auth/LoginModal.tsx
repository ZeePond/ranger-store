"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogIn,
  X,
  User,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  KeyRound,
} from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
  isDarkMode: boolean;
}

export default function LoginModal({
  isOpen,
  onClose,
  onSwitchToRegister,
  isDarkMode,
}: LoginModalProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const resetForm = () => {
    setIdentifier("");
    setPassword("");
    setShowPassword(false);
    setErrorMsg("");
    setInfoMsg("");
    setIsSuccess(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetForm, 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    if (!identifier.trim()) {
      setErrorMsg("กรุณากรอกชื่อผู้ใช้หรืออีเมล");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("กรุณากรอกรหัสผ่านให้ถูกต้อง (อย่างน้อย 6 ตัวอักษร)");
      return;
    }

    setIsSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md overflow-hidden rounded-2xl border p-6 shadow-2xl ${
              isDarkMode
                ? "border-purple-500/35 bg-gradient-to-b from-[#151220] to-[#0E0C14] shadow-purple-900/40"
                : "border-purple-200 bg-white shadow-purple-900/15"
            }`}
          >
            {/* แถบไฟนีออนด้านบน */}
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500" />

            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    isDarkMode
                      ? "border-purple-500/35 bg-purple-500/15 text-purple-300 shadow-[0_0_15px_rgba(139,44,245,0.25)]"
                      : "border-purple-200 bg-purple-100 text-purple-600"
                  }`}
                >
                  <LogIn className="h-5 w-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    เข้าสู่ระบบ
                  </h3>
                  <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                    ยินดีต้อนรับกลับสู่ RANGER STORE
                  </p>
                </div>
              </div>

              <button
                onClick={handleClose}
                className={`rounded-lg p-1.5 transition ${
                  isDarkMode
                    ? "text-slate-400 hover:bg-white/10 hover:text-white"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isSuccess ? (
              <div className="mt-6 text-center">
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border ${
                    isDarkMode
                      ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.25)]"
                      : "border-emerald-200 bg-emerald-50 text-emerald-600"
                  }`}
                >
                  <CheckCircle2 className="h-9 w-9" />
                </div>

                <h4 className={`mt-4 text-lg font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  เข้าสู่ระบบสำเร็จ!
                </h4>
                <p className={`mt-1.5 text-xs leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                  ยินดีต้อนรับ{" "}
                  <span className="font-bold text-purple-400">{identifier}</span>
                  <br />
                  คุณสามารถเลือกซื้อไอดีและเติมเงินเข้าระบบได้ทันที
                </p>

                <button
                  onClick={handleClose}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] py-3 text-sm font-bold text-white shadow-md shadow-purple-600/25 transition hover:brightness-110"
                >
                  เริ่มเลือกซื้อไอดีเลย
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {errorMsg && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                      isDarkMode
                        ? "border-rose-500/35 bg-rose-500/15 text-rose-300"
                        : "border-rose-200 bg-rose-50 text-rose-700"
                    }`}
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {infoMsg && (
                  <div
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                      isDarkMode
                        ? "border-purple-500/35 bg-purple-500/15 text-purple-200"
                        : "border-purple-200 bg-purple-50 text-purple-700"
                    }`}
                  >
                    <KeyRound className="h-4 w-4 shrink-0 text-purple-400" />
                    <span>{infoMsg}</span>
                  </div>
                )}

                {/* 1. ชื่อผู้ใช้หรืออีเมล */}
                <div>
                  <label
                    className={`mb-1.5 block text-xs font-semibold ${
                      isDarkMode ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    ชื่อผู้ใช้หรืออีเมล
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="กรอกชื่อผู้ใช้ หรือ อีเมลของคุณ..."
                      autoComplete="username"
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition focus:border-purple-500 focus:outline-none ${
                        isDarkMode
                          ? "border-white/10 bg-[#1B1826] text-white placeholder-slate-500 focus:bg-[#201C2D]"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white"
                      }`}
                    />
                  </div>
                </div>

                {/* 2. รหัสผ่าน */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      className={`text-xs font-semibold ${
                        isDarkMode ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      รหัสผ่าน
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg("");
                        setInfoMsg("ระบบกู้คืนรหัสผ่านจะส่งลิงก์ Reset ไปยังอีเมลที่คุณผูกไว้ครับ");
                      }}
                      className="text-[11px] font-medium text-purple-400 hover:underline"
                    >
                      ลืมรหัสผ่าน?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="กรอกรหัสผ่านของคุณ..."
                      autoComplete="current-password"
                      className={`w-full rounded-xl border py-2.5 pr-10 pl-10 text-sm transition focus:border-purple-500 focus:outline-none ${
                        isDarkMode
                          ? "border-white/10 bg-[#1B1826] text-white placeholder-slate-500 focus:bg-[#201C2D]"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      tabIndex={-1}
                      className={`absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 ${
                        isDarkMode ? "text-slate-400 hover:text-white" : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* จดจำการเข้าสู่ระบบ */}
                <label className="flex cursor-pointer items-center gap-2 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 accent-[#8B2CF5]"
                  />
                  <span className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                    จดจำการเข้าสู่ระบบในอุปกรณ์นี้
                  </span>
                </label>

                {/* ปุ่มกดเข้าสู่ระบบ */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] py-3 text-sm font-bold text-white shadow-md shadow-purple-600/25 transition hover:brightness-110 active:scale-[0.99]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>เข้าสู่ระบบ</span>
                </button>

                <p className={`pt-1 text-center text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  ยังไม่มีบัญชีผู้ใช้?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      onSwitchToRegister();
                    }}
                    className="font-bold text-purple-400 underline-offset-4 hover:underline"
                  >
                    สมัครสมาชิกใหม่
                  </button>
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
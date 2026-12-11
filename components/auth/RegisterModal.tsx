"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  X,
  User,
  Mail,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  LogIn,
} from "lucide-react";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
  isDarkMode: boolean;
}

export default function RegisterModal({
  isOpen,
  onClose,
  onSwitchToLogin,
  isDarkMode,
}: RegisterModalProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const resetForm = () => {
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setErrorMsg("");
    setIsSuccess(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetForm, 200);
  };

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { level: 0, label: "", color: "bg-transparent" };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 8 && /[A-Za-z]/.test(pwd) && /[0-9]/.test(pwd)) score += 1;
    if (pwd.length >= 10 && /[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 1) return { level: 1, label: "ความปลอดภัยต่ำ", color: "bg-rose-500" };
    if (score === 2) return { level: 2, label: "ความปลอดภัยปานกลาง", color: "bg-amber-400" };
    return { level: 3, label: "ความปลอดภัยสูง", color: "bg-emerald-500" };
  };

  const strength = getPasswordStrength(password);
  const isPasswordMatch = confirmPassword.length > 0 && password === confirmPassword;
  const isPasswordMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const trimmedUser = username.trim();
    const trimmedEmail = email.trim();

    if (trimmedUser.length < 4) {
      setErrorMsg("กรุณากรอกชื่อผู้ใช้อย่างน้อย 4 ตัวอักษร");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น example@gmail.com)");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน");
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
                  <UserPlus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-extrabold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    สมัครสมาชิกใหม่
                  </h3>
                  <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                    สร้างบัญชี RANGER STORE เพื่อซื้อไอดีอัตโนมัติ 24 ชม.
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
                  สมัครสมาชิกสำเร็จ!
                </h4>
                <p className={`mt-1.5 text-xs leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                  ยินดีต้อนรับคุณ{" "}
                  <span className="font-bold text-purple-400">{username}</span> เข้าสู่ RANGER STORE
                  <br />
                  บันทึกอีเมล{" "}
                  <span className={`font-mono font-semibold ${isDarkMode ? "text-slate-200" : "text-slate-800"}`}>
                    {email}
                  </span>{" "}
                  สำหรับกู้คืนรหัสผ่านเรียบร้อยแล้ว
                </p>

                <button
                  onClick={() => {
                    resetForm();
                    onSwitchToLogin();
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] py-3 text-sm font-bold text-white shadow-md shadow-purple-600/25 transition hover:brightness-110"
                >
                  <LogIn className="h-4 w-4" />
                  <span>ไปหน้าเข้าสู่ระบบ</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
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

                {/* 1. ชื่อผู้ใช้ */}
                <div>
                  <label
                    className={`mb-1.5 flex items-center justify-between text-xs font-semibold ${
                      isDarkMode ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <span>ชื่อผู้ใช้ (Username)</span>
                    <span className={`text-[11px] font-normal ${isDarkMode ? "text-slate-500" : "text-slate-400"}`}>
                      อย่างน้อย 4 ตัวอักษร
                    </span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ตั้งชื่อผู้ใช้ของคุณ..."
                      autoComplete="username"
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition focus:border-purple-500 focus:outline-none ${
                        isDarkMode
                          ? "border-white/10 bg-[#1B1826] text-white placeholder-slate-500 focus:bg-[#201C2D]"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white"
                      }`}
                    />
                  </div>
                </div>

                {/* 2. อีเมล (สำหรับ Reset เวลาลืมรหัสผ่าน) */}
                <div>
                  <label
                    className={`mb-1.5 flex flex-wrap items-center justify-between gap-1 text-xs font-semibold ${
                      isDarkMode ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <span>อีเมล (Email)</span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                        isDarkMode
                          ? "bg-purple-500/15 text-purple-300"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      <KeyRound className="h-3 w-3" />
                      ใช้สำหรับ Reset กรณีลืมรหัสผ่าน
                    </span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      autoComplete="email"
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition focus:border-purple-500 focus:outline-none ${
                        isDarkMode
                          ? "border-white/10 bg-[#1B1826] text-white placeholder-slate-500 focus:bg-[#201C2D]"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white"
                      }`}
                    />
                  </div>
                </div>

                {/* 3. รหัสผ่าน */}
                <div>
                  <label
                    className={`mb-1.5 flex items-center justify-between text-xs font-semibold ${
                      isDarkMode ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <span>รหัสผ่าน (Password)</span>
                    {password.length > 0 && (
                      <span
                        className={`text-[11px] font-medium ${
                          strength.level === 1
                            ? "text-rose-400"
                            : strength.level === 2
                            ? "text-amber-400"
                            : "text-emerald-400"
                        }`}
                      >
                        {strength.label}
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-purple-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="ตั้งรหัสผ่านอย่างน้อย 6 ตัวอักษร..."
                      autoComplete="new-password"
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

                  {password.length > 0 && (
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {[1, 2, 3].map((step) => (
                        <div
                          key={step}
                          className={`h-1 rounded-full transition-colors ${
                            strength.level >= step
                              ? strength.color
                              : isDarkMode
                              ? "bg-white/10"
                              : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. ยืนยันรหัสผ่าน */}
                <div>
                  <label
                    className={`mb-1.5 flex items-center justify-between text-xs font-semibold ${
                      isDarkMode ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <span>ยืนยันรหัสผ่าน (Confirm Password)</span>
                    {isPasswordMatch && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                        <Check className="h-3 w-3" /> รหัสผ่านตรงกัน
                      </span>
                    )}
                    {isPasswordMismatch && (
                      <span className="text-[11px] font-medium text-rose-400">รหัสผ่านไม่ตรงกัน</span>
                    )}
                  </label>
                  <div className="relative">
                    <ShieldCheck
                      className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                        isPasswordMatch
                          ? "text-emerald-400"
                          : isPasswordMismatch
                          ? "text-rose-400"
                          : "text-purple-400"
                      }`}
                    />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="กรอกรหัสผ่านอีกครั้ง..."
                      autoComplete="new-password"
                      className={`w-full rounded-xl border py-2.5 pr-10 pl-10 text-sm transition focus:outline-none ${
                        isPasswordMismatch
                          ? "border-rose-500/60 focus:border-rose-500"
                          : isPasswordMatch
                          ? "border-emerald-500/60 focus:border-emerald-500"
                          : "focus:border-purple-500"
                      } ${
                        isDarkMode
                          ? "border-white/10 bg-[#1B1826] text-white placeholder-slate-500 focus:bg-[#201C2D]"
                          : "border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      tabIndex={-1}
                      className={`absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 ${
                        isDarkMode ? "text-slate-400 hover:text-white" : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] py-3 text-sm font-bold text-white shadow-md shadow-purple-600/25 transition hover:brightness-110 active:scale-[0.99]"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>ยืนยันการสมัครสมาชิก</span>
                </button>

                <p className={`pt-1 text-center text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  มีบัญชีผู้ใช้อยู่แล้ว?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      onSwitchToLogin();
                    }}
                    className="font-bold text-purple-400 underline-offset-4 hover:underline"
                  >
                    เข้าสู่ระบบเลย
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
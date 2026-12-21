import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [fullName,setFullName] = useState(user?.fullName || "");
  const [username,setUsername] = useState(user?.username || "");
  const [currentPassword,setCurrentPassword] = useState("");
  const [newPassword,setNewPassword] = useState("");
  const [message,setMessage] = useState("");
  const [error,setError] = useState("");
  const saveProfile = async e => {
    e.preventDefault();setMessage("");setError("");
    try {const {data}=await api.put("/auth/profile",{fullName,username});updateUser(data.user);setMessage("Profile updated.");}
    catch(err){setError(err.response?.data?.message||"Could not update profile.");}
  };
  const changePassword = async e => {
    e.preventDefault();setMessage("");setError("");
    try {const {data}=await api.put("/auth/change-password",{currentPassword,newPassword});setMessage(data.message);setCurrentPassword("");setNewPassword("");}
    catch(err){setError(err.response?.data?.message||"Could not change password.");}
  };
  return <section className="mx-auto max-w-3xl px-4 py-10 sm:px-5 sm:py-14">
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Your account</p><h1 className="mt-3 text-3xl font-semibold text-[#263b32] sm:text-4xl">A little about you</h1>
    <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 sm:mt-8 sm:p-8">
      <p className="break-words text-sm text-stone-500">Email: {user?.email}</p><p className="mt-1 text-sm text-stone-500">Member since: {user?.createdAt?new Date(user.createdAt).toLocaleDateString():"—"}</p>
      <h2 className="mt-8 text-xl font-semibold">Edit profile</h2>
      <form onSubmit={saveProfile} className="mt-4 grid gap-4"><label className="text-sm">Full name<input value={fullName} onChange={e=>setFullName(e.target.value)} className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base"/></label><label className="text-sm">Username<input value={username} onChange={e=>setUsername(e.target.value)} className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base"/></label><button className="w-full rounded-full bg-[#263b32] px-6 py-3 text-sm text-white sm:w-fit">Save changes</button></form>
      <h2 className="mt-10 border-t border-stone-200 pt-8 text-xl font-semibold">Change password</h2>
      <form onSubmit={changePassword} className="mt-4 grid gap-4"><label className="text-sm">Current password<input type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base"/></label><label className="text-sm">New password<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 text-base"/></label><button className="w-full rounded-full border border-[#263b32] px-6 py-3 text-sm text-[#263b32] sm:w-fit">Update password</button></form>
      {message&&<p className="mt-5 text-sm text-emerald-800">{message}</p>}{error&&<p className="mt-5 text-sm text-rose-700">{error}</p>}
    </div>
  </section>;
}

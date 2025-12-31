"use client";
export default function Contact() {
  return (
    <div className="p-10">
        <div className="border border-slate-700 rounded shadow-sm shadow-slate-500/50 p-6 w-96 h-48 flex flex-col justify-between"> 
      <h2 className="text-3xl text-slate-900 font-bold">Contact Us</h2>
      <p>Email us at test@example.com</p>
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition-colors duration-300" onClick={() => alert("0313-XXXXXXX")}>Contact us!</button>
      </div>
    </div>
  );
}
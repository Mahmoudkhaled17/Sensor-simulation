import React, { useState } from 'react';
import axios from 'axios';
import { PlusCircle, MapPin } from 'lucide-react';
import MapSection from './MapSection';

const AddSensorForm = ({ BACKEND_URL, onSensorAdded }) => {
  const [newSensorName, setNewSensorName] = useState('');
  const [newSensorDesc, setNewSensorDesc] = useState('');
  const [clickedCoords, setClickedCoords] = useState(null); // مخزن [Lng, Lat]
  const [loading, setLoading] = useState(false);

  const handleAddSensor = async (e) => {
    e.preventDefault();
    if (!clickedCoords) return alert("🛑 خطأ: من فضلك اضغط بالماوس أولاً على الخريطة للقط نقاط الإحداثيات العشرية!");
    if (!newSensorName.trim()) return alert("من فضلك اكتب اسم الحساس أولاً!");

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/sensor/addsensor`, {
        name: newSensorName,
        description: newSensorDesc || "حساس ميداني",
        location: clickedCoords
      });
      alert(`🎉 تم زراعة وتثبيت الحساس الجغرافي "${newSensorName}" في PostGIS بنجاح!`);
      setNewSensorName('');
      setNewSensorDesc('');
      setClickedCoords(null);
      if (onSensorAdded) onSensorAdded(); // ريفريش للقائمة المنسدلة
    } catch (err) {
      alert("⚠️ فشل التثبيت الجغرافي بالسيرفر.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col space-y-4">
      <h2 className="text-sm font-bold text-slate-700 border-b pb-2 flex items-center gap-2">
        <MapPin className="w-4 h-4 text-emerald-600" />
        زرع حساس جديد جغرافياً
      </h2>
      <p className="text-xs text-slate-400">اضغط على أي مكان في حقول الخريطة للقط خطوط الطول والعرض تلقائياً:</p>
      
      <MapSection clickedCoords={clickedCoords} setClickedCoords={setClickedCoords} />
      
      <form onSubmit={handleAddSensor} className="space-y-3 pt-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <label className="text-[10px] text-gray-400">خط الطول (Lng):</label>
            <input type="text" value={clickedCoords ? clickedCoords[0].toFixed(6) : "اضغط على الخريطة"} className="bg-slate-50 border p-2 rounded-lg text-xs font-mono font-bold text-center" readOnly />
          </div>
          <div className="flex flex-col space-y-1">
            <label className="text-[10px] text-gray-400">خط العرض (Lat):</label>
            <input type="text" value={clickedCoords ? clickedCoords[1].toFixed(6) : "اضغط على الخريطة"} className="bg-slate-50 border p-2 rounded-lg text-xs font-mono font-bold text-center" readOnly />
          </div>
        </div>
        <input type="text" value={newSensorName} onChange={(e) => setNewSensorName(e.target.value)} placeholder="اكتب اسم الحساس (مثال: مستشعر منوف 5)" className="w-full border p-2 rounded-lg text-xs text-right" required />
        <input type="text" value={newSensorDesc} onChange={(e) => setNewSensorDesc(e.target.value)} placeholder="وصف الحساس أو مكانه بالقرية" className="w-full border p-2 rounded-lg text-xs text-right" />
        <button type="submit" disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5">
          <PlusCircle size={14} /> تثبيت الحساس جغرافياً في PostGIS
        </button>
      </form>
    </div>
  );
};

export default AddSensorForm;

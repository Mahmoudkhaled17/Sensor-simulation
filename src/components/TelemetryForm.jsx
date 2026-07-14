import React, { useState } from 'react';
import axios from 'axios';
import { Thermometer, Droplet, Activity } from 'lucide-react';

const TelemetryForm = ({ BACKEND_URL, sensorsList }) => {
  const [selectedSensorId, setSelectedSensorId] = useState('');
  const [temp, setTemp] = useState(25);
  const [moisture, setMoisture] = useState(35);
  const [ph, setPh] = useState(7.2);
  const [loading, setLoading] = useState(false);

  const handleAddReading = async (e) => {
    if (e) e.preventDefault();
    if (!selectedSensorId) return alert("من فضلك اختر المستشعر المستهدف من القائمة أولاً!");

    try {
      setLoading(true);
      await axios.post(`${BACKEND_URL}/sensor/addreading`, {
        sensor_id: parseInt(selectedSensorId),
        temperature: parseFloat(temp),
        soil_moisture: parseFloat(moisture),
        soil_ph: parseFloat(ph)
      });
      alert(`⚡ تم بث وحقن إشارات الـ Telemetry بنجاح للسنسور [${selectedSensorId}] حياً بالوقت الحالي!`);
    } catch (err) {
      alert("⚠️ فشل بث وإرسال القراءات؛ تأكد من حقول الـ Schema بالباك إند.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col space-y-4">
      <h2 className="text-sm font-bold text-slate-700 border-b pb-2 flex items-center gap-2">
        <Activity className="w-4 h-4 text-blue-600" />
        بث قراءات الـ IoT والـ Telemetry
      </h2>
      <p className="text-xs text-slate-400">اختر المستشعر المستهدف وحرك المؤشرات لبث البيانات بالتواريخ الحية:</p>
      
      <form onSubmit={handleAddReading} className="space-y-5">
        <div className="flex flex-col space-y-1">
          <label className="text-xs font-medium text-slate-500">استهداف المستشعر:</label>
          <select value={selectedSensorId} onChange={(e) => setSelectedSensorId(e.target.value)} className="w-full border p-2.5 rounded-lg text-xs bg-slate-50 font-medium text-right" required>
            <option value="">-- اختر المستشعر المستهدف للبث حياً --</option>
            {sensorsList.map(s => (
              <option key={s.id} value={s.id}>📍 [ID: {s.id}] - {s.name}</option>
            ))}
          </select>
        </div>

        {/* شريط التحكم في درجة حرارة التربة */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-500 flex items-center gap-1"><Thermometer size={14} /> حرارة التربة (مئوية):</span>
            <span className="text-amber-600 font-bold">{temp} °C</span>
          </div>
          <input type="range" min="10" max="50" step="0.5" value={temp} onChange={(e) => setTemp(e.target.value)} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-600" />
        </div>

        {/* شريط التحكم في نسبة رطوبة التربة */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-500 flex items-center gap-1"><Droplet size={14} /> رطوبة التربة (%):</span>
            <span className="text-blue-600 font-bold">{moisture} %</span>
          </div>
          <input type="range" min="5" max="80" step="0.5" value={moisture} onChange={(e) => setMoisture(e.target.value)} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
        </div>

        {/* شريط التحكم في تركيز الـ pH لحموضة الأرض */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-500 flex items-center gap-1"><Activity size={14} /> درجة حموضة التربة (Soil pH):</span>
            <span className="text-emerald-600 font-bold">{ph}</span>
          </div>
          <input type="range" min="4" max="10" step="0.1" value={ph} onChange={(e) => setPh(e.target.value)} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg text-xs font-bold transition-all shadow-md">
          ⚡ بث وحقن إشارات الـ Telemetry حياً الحين
        </button>
      </form>
    </div>
  );
};

export default TelemetryForm;

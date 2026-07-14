import React from 'react';
// 🚀 استدعاء مكوّن المحاكاة الميداني الذكي بالمسار الصحيح
import IoTSimulator from './IoTSimulator'; 

function App() {
  return (
    <div className="min-h-screen bg-slate-50 w-full overflow-x-hidden">
      {/* 🛰️ عرض لوحة البث والمحاكاة الميدانية الحية للحساسات */}
      <IoTSimulator />
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Radio } from 'lucide-react';
import AddSensorForm from './components/AddSensorForm';
import TelemetryForm from './components/TelemetryForm';

const BACKEND_URL = "http://127.0.0.1:8000";

const IoTSimulator = () => {
  const [sensorsList, setSensorsList] = useState([]);

  useEffect(() => {
    fetchDeployedSensors();
  }, []);

  const fetchDeployedSensors = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/sensor/all`);
      setSensorsList(res.data);
    } catch (err) {
      console.error("❌ خطأ في جلب الحساسات الجغرافية من السيرفر:", err);
    }
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#f8fafc', minHeight: '100vh', width: '100%', fontFamily: 'sans-serif' }} dir="rtl">
      <div style={{ maxWidth: '1150px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* هيدر اللوحة التكنولوجية للمحاكي الميداني */}
        <div style={{ backgroundColor: '#064e3b', padding: '24px', borderRadius: '16px', color: '#ffffff', display: 'flex', justifyContent: 'between', alignItems: 'center', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <div style={{ textAlign: 'right', flex: 1 }}>
            <h1 style={{ fontSize: '20px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <Radio style={{ color: '#4ade80', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} size={20} />
              نظام محاكاة وبث الحساسات الحقلية المستقل (React-GIS Engine)
            </h1>
            <p style={{ fontSize: '12px', color: '#a7f3d0', marginTop: '4px', margin: 0 }}>بث إشارات الـ Telemetry الجيومكانية حياً إلى قاعدة بيانات PostGIS</p>
          </div>
          <span style={{ backgroundColor: '#047857', padding: '4px 12px', borderRadius: '9999px', fontSize: '12px', fontWeight: 'bold', color: '#d1fae5' }}>LIVE COUPLING</span>
        </div>

        {/* 🎯 [التصحيح البصري الفولاذي]: إجبار الشاشة على الانقسام لعمودين متناسقين جنباً إلى جنب بالـ Flex layout */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: '24px', width: '100%', flexWrap: 'wrap' }}>
          
          {/* العمود الأيمن: موديول زرع الحساس جغرافياً */}
          <div style={{ flex: '1 1 500px', backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgb(0 0 0 / 0.1)' }}>
            <AddSensorForm BACKEND_URL={BACKEND_URL} onSensorAdded={fetchDeployedSensors} />
          </div>

          {/* العمود الأيسر: موديول بث قراءات الـ IoT */}
          <div style={{ flex: '1 1 500px', backgroundColor: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #f1f5f9', boxShadow: '0 1px 3px rgb(0 0 0 / 0.1)' }}>
            <TelemetryForm BACKEND_URL={BACKEND_URL} sensorsList={sensorsList} />
          </div>

        </div>

      </div>
    </div>
  );
};

export default IoTSimulator;

import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'zh' | 'ja';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    dashboard: 'Manager Dashboard',
    fleet: 'Fleet & Driver Dispatch',
    routes: 'Route Optimizer',
    traffic: 'Traffic Prediction',
    delays: 'Delay Predictor',
    fleetAi: 'AI Fleet Optimization',
    fuelEv: 'Fuel & EV Calculator',
    weather: 'Weather Impact',
    copilot: 'AI Mobility Copilot',
    analytics: 'Analytics & Reports',
    settings: 'Settings',
    liveGps: 'Live GPS Tracking',
    iotHealth: 'IoT Vehicle Health',
    predictiveMaint: 'Predictive Maintenance',
    evChargers: 'EV Charging Stations',
    voiceAssistant: 'Voice Assistant',
    smartCity: 'Smart City Data',
    activeVehicles: 'Active Vehicles',
    searchPlaceholder: 'Search fleet, routes, or drivers...',
    selectLanguage: 'Language',
  },
  es: {
    dashboard: 'Panel de Control',
    fleet: 'Gestión de Flotas',
    routes: 'Optimizador de Rutas',
    traffic: 'Predicción de Tráfico',
    delays: 'Predictor de Retrasos',
    fleetAi: 'Optimización de Flota IA',
    fuelEv: 'Calculadora Combustible y EV',
    weather: 'Impacto del Clima',
    copilot: 'Copiloto IA de Movilidad',
    analytics: 'Análisis e Informes',
    settings: 'Ajustes',
    liveGps: 'Rastreo GPS en Vivo',
    iotHealth: 'Salud de Vehículos IoT',
    predictiveMaint: 'Mantenimiento Predictivo',
    evChargers: 'Estaciones de Carga EV',
    voiceAssistant: 'Asistente de Voz',
    smartCity: 'Datos de Ciudad Inteligente',
    activeVehicles: 'Vehículos Activos',
    searchPlaceholder: 'Buscar flota, rutas o conductores...',
    selectLanguage: 'Idioma',
  },
  fr: {
    dashboard: 'Tableau de bord',
    fleet: 'Gestion de Flotte',
    routes: 'Optimiseur d’Itinéraire',
    traffic: 'Prédiction du Trafic',
    delays: 'Prédiction des Retards',
    fleetAi: 'Optimisation Flotte IA',
    fuelEv: 'Calculateur Carburant & EV',
    weather: 'Impact Météo',
    copilot: 'Copilote Mobilité IA',
    analytics: 'Analyses & Rapports',
    settings: 'Paramètres',
    liveGps: 'Suivi GPS en direct',
    iotHealth: 'Santé Véhicule IoT',
    predictiveMaint: 'Maintenance Prédictive',
    evChargers: 'Bornes de Recharge EV',
    voiceAssistant: 'Assistant Vocal',
    smartCity: 'Données Smart City',
    activeVehicles: 'Véhicules Actifs',
    searchPlaceholder: 'Rechercher flotte, itinéraires...',
    selectLanguage: 'Langue',
  },
  de: {
    dashboard: 'Manager Dashboard',
    fleet: 'Flottenmanagement',
    routes: 'Routenoptimierer',
    traffic: 'Verkehrsvorhersage',
    delays: 'Verspätungsvorhersage',
    fleetAi: 'KI Flottenoptimierung',
    fuelEv: 'Kraftstoff & EV Rechner',
    weather: 'Wetterauswirkungen',
    copilot: 'KI Mobilitäts-Copilot',
    analytics: 'Analysen & Berichte',
    settings: 'Einstellungen',
    liveGps: 'Echtzeit-GPS-Ortung',
    iotHealth: 'IoT Fahrzeugzustand',
    predictiveMaint: 'Vorausschauende Wartung',
    evChargers: 'EV-Ladestationen',
    voiceAssistant: 'Sprachassistent',
    smartCity: 'Smart City Daten',
    activeVehicles: 'Aktive Fahrzeuge',
    searchPlaceholder: 'Flotte, Routen suchen...',
    selectLanguage: 'Sprache',
  },
  hi: {
    dashboard: 'प्रबंधक डैशबोर्ड',
    fleet: 'बेड़ा और चालक प्रेषण',
    routes: 'मार्ग अनुकूलक',
    traffic: 'यातायात भविष्यवाणी',
    delays: 'विलंब भविष्यवक्ता',
    fleetAi: 'एआई बेड़ा अनुकूलन',
    fuelEv: 'ईंधन और ईवी कैलकुलेटर',
    weather: 'मौसम प्रभाव',
    copilot: 'एआई गतिशीलता सह-पायलट',
    analytics: 'विश्लेषण और रिपोर्ट',
    settings: 'सेटिंग्स',
    liveGps: 'लाइव जीपीएस ट्रैकिंग',
    iotHealth: 'आईओटी वाहन स्वास्थ्य',
    predictiveMaint: 'पूर्वानुमानित रखरखाव',
    evChargers: 'ईवी चार्जिंग स्टेशन',
    voiceAssistant: 'वॉयस असिस्टेंट',
    smartCity: 'स्मार्ट सिटी डेटा',
    activeVehicles: 'सक्रिय वाहन',
    searchPlaceholder: 'बेड़ा, मार्ग खोजें...',
    selectLanguage: 'भाषा',
  },
  zh: {
    dashboard: '管理仪表板',
    fleet: '车队与司机调度',
    routes: '路线优化器',
    traffic: '交通预测',
    delays: '延迟预测器',
    fleetAi: 'AI车队优化',
    fuelEv: '燃料与电动车计算器',
    weather: '天气影响',
    copilot: 'AI移动出行副驾驶',
    analytics: '分析与报告',
    settings: '设置',
    liveGps: '实时GPS追踪',
    iotHealth: 'IoT车辆健康监测',
    predictiveMaint: '预测性维护',
    evChargers: '电动车充电站',
    voiceAssistant: '语音助手',
    smartCity: '智慧城市数据',
    activeVehicles: '活跃车辆',
    searchPlaceholder: '搜索车队、路线或司机...',
    selectLanguage: '语言',
  },
  ja: {
    dashboard: '管理ダッシュボード',
    fleet: 'フリート＆ドライバー派遣',
    routes: 'ルート最適化',
    traffic: '交通予測',
    delays: '遅延予測',
    fleetAi: 'AIフリート最適化',
    fuelEv: '燃料＆EV計算機',
    weather: '天候影響',
    copilot: 'AIモビリティコパイロット',
    analytics: '分析とレポート',
    settings: '設定',
    liveGps: 'リアルタイムGPS追跡',
    iotHealth: 'IoT車両ヘルスモニタリング',
    predictiveMaint: '予知保全',
    evChargers: 'EV充電スタンド',
    voiceAssistant: '音声アシスタント',
    smartCity: 'スマートシティデータ',
    activeVehicles: '稼働中車両',
    searchPlaceholder: '车辆、ルートを検索...',
    selectLanguage: '言語',
  }
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, defaultText?: string) => string;
  currentLanguageInfo: LanguageInfo;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    return (localStorage.getItem('movemind_lang') as LanguageCode) || 'en';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('movemind_lang', lang);
  };

  const t = (key: string, defaultText?: string) => {
    return TRANSLATIONS[language]?.[key] || defaultText || key;
  };

  const currentLanguageInfo = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLanguageInfo }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Lottie from 'lottie-react';
import { Settings, Moon, Sun, Clock, Save, History as HistoryIcon, PlusCircle, CheckCircle, Earth, X, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

import angelAnim from '../public/emojis/Angel.json';
import angryAnim from '../public/emojis/Angry.json';
import blushingAnim from '../public/emojis/Blushing.json';
import coolAnim from '../public/emojis/Cool.json';
import cryingAnim from '../public/emojis/Crying.json';
import cussingAnim from '../public/emojis/Cussing.json';
import flushedAnim from '../public/emojis/Flushed.json';
import happyAnim from '../public/emojis/Happy.json';
import heartEyesAnim from '../public/emojis/Heart Eyes.json';
import kissAnim from '../public/emojis/Kiss.json';
import laughingTearsAnim from '../public/emojis/Laughing Tears.json';
import laughingAnim from '../public/emojis/Laughing.json';
import mehAnim from '../public/emojis/Meh.json';
import noseSteamAnim from '../public/emojis/Nose Steam.json';
import sadTearAnim from '../public/emojis/Sad Tear.json';
import sadAnim from '../public/emojis/Sad.json';
import shockedAnim from '../public/emojis/Shocked.json';
import sillyAnim from '../public/emojis/Silly.json';
import sleepingAnim from '../public/emojis/Sleeping.json';
import vomitingAnim from '../public/emojis/Vomiting.json';

const EMOTIONS = [
  { id: 'Angel', name: 'emotions.Angel', anim: angelAnim, color: 'from-blue-200 to-indigo-300' },
  { id: 'Angry', name: 'emotions.Angry', anim: angryAnim, color: 'from-rose-500 to-red-700' },
  { id: 'Blushing', name: 'emotions.Blushing', anim: blushingAnim, color: 'from-pink-300 to-rose-400' },
  { id: 'Cool', name: 'emotions.Cool', anim: coolAnim, color: 'from-sky-400 to-blue-600' },
  { id: 'Crying', name: 'emotions.Crying', anim: cryingAnim, color: 'from-blue-400 to-cyan-600' },
  { id: 'Cussing', name: 'emotions.Cussing', anim: cussingAnim, color: 'from-red-600 to-orange-800' },
  { id: 'Flushed', name: 'emotions.Flushed', anim: flushedAnim, color: 'from-orange-300 to-red-400' },
  { id: 'Happy', name: 'emotions.Happy', anim: happyAnim, color: 'from-amber-400 to-orange-500' },
  { id: 'Heart Eyes', name: 'emotions.Heart Eyes', anim: heartEyesAnim, color: 'from-pink-500 to-rose-600' },
  { id: 'Kiss', name: 'emotions.Kiss', anim: kissAnim, color: 'from-rose-400 to-pink-500' },
  { id: 'Laughing Tears', name: 'emotions.Laughing Tears', anim: laughingTearsAnim, color: 'from-yellow-400 to-amber-600' },
  { id: 'Laughing', name: 'emotions.Laughing', anim: laughingAnim, color: 'from-yellow-300 to-yellow-500' },
  { id: 'Meh', name: 'emotions.Meh', anim: mehAnim, color: 'from-slate-300 to-gray-500' },
  { id: 'Nose Steam', name: 'emotions.Nose Steam', anim: noseSteamAnim, color: 'from-gray-400 to-slate-700' },
  { id: 'Sad Tear', name: 'emotions.Sad Tear', anim: sadTearAnim, color: 'from-indigo-300 to-blue-500' },
  { id: 'Sad', name: 'emotions.Sad', anim: sadAnim, color: 'from-indigo-400 to-purple-600' },
  { id: 'Shocked', name: 'emotions.Shocked', anim: shockedAnim, color: 'from-purple-300 to-purple-500' },
  { id: 'Silly', name: 'emotions.Silly', anim: sillyAnim, color: 'from-green-300 to-emerald-500' },
  { id: 'Sleeping', name: 'emotions.Sleeping', anim: sleepingAnim, color: 'from-indigo-300 to-indigo-500' },
  { id: 'Vomiting', name: 'emotions.Vomiting', anim: vomitingAnim, color: 'from-lime-400 to-green-600' },
];

interface HistoryEntry {
  id: string;
  emotionId: string;
  notes: string;
  date: string;
  timestamp: number;
}

function App() {
  const { t, i18n } = useTranslation();
  
  const [langSelected, setLangSelected] = useState<boolean>(!!localStorage.getItem('language'));
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return localStorage.getItem('theme') as 'light' | 'dark' || 'light';
  });
  
  const [activeTab, setActiveTab] = useState<'track' | 'history'>('track');
  const [showSettings, setShowSettings] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = localStorage.getItem('emotionHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedSuccess, setSavedSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLanguageSelect = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
    setLangSelected(true);
    setShowSettings(false);
  };

  const handleSaveCard = (emotionId: string) => {
    if (!notes.trim()) return;

    const newEntry: HistoryEntry = {
      id: Math.random().toString(36).substring(2, 9),
      emotionId: emotionId,
      notes,
      date,
      timestamp: Date.now()
    };

    const newHistory = [newEntry, ...history];
    setHistory(newHistory);
    localStorage.setItem('emotionHistory', JSON.stringify(newHistory));
    
    setNotes('');
    setSavedSuccess(emotionId);
    setTimeout(() => {
      setSavedSuccess(null);
      setActiveCardId(null);
    }, 2000);
  };

  const handleDelete = (id: string) => {
    const newHistory = history.filter(entry => entry.id !== id);
    setHistory(newHistory);
    localStorage.setItem('emotionHistory', JSON.stringify(newHistory));
  };

  const getEmotionDetails = (id: string) => EMOTIONS.find(e => e.id === id) || EMOTIONS[0];

  if (!langSelected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-500 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000"></div>
        
        <div className="max-w-md w-full glass-panel dark:glass-panel-dark rounded-3xl p-10 shadow-2xl relative z-10 flex flex-col items-center">
          <div className="mb-8 w-40 h-40">
            <Lottie animationData={happyAnim} loop={true} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mb-2 text-center">{t('hello')}</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-10 text-center">{t('select_desc')}</p>
          
          <div className="flex flex-col w-full gap-4">
            <button onClick={() => handleLanguageSelect('en')} className="lang-btn group">
              <span className="text-2xl mr-3">🇬🇧</span> <span className="font-semibold text-lg flex-1 text-left">English</span>
              <CheckCircle className="w-5 h-5 text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => handleLanguageSelect('te')} className="lang-btn group">
              <span className="text-2xl mr-3">🇮🇳</span> <span className="font-semibold text-lg flex-1 text-left">తెలుగు (Telugu)</span>
              <CheckCircle className="w-5 h-5 text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => handleLanguageSelect('hi')} className="lang-btn group">
              <span className="text-2xl mr-3">🇮🇳</span> <span className="font-semibold text-lg flex-1 text-left">हिन्दी (Hindi)</span>
              <CheckCircle className="w-5 h-5 text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-500 overflow-hidden flex flex-col w-full h-full">
      <div className="absolute top-[-20%] left-[10%] w-[40rem] h-[40rem] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
      
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-10 py-3 sm:py-4 flex justify-between items-center bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl border-b border-white/20 dark:border-slate-800/50 shadow-sm">
        <div className="flex-1 min-w-0 mr-4">
          <h1 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent flex items-center cursor-pointer truncate" onClick={() => setActiveTab('track')}>
            {t('welcome')}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block truncate">{format(new Date(), 'EEEE, MMMM do')}</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button 
            onClick={toggleTheme} 
            className="p-2 sm:p-3 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 transition duration-300"
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="w-5 h-5 text-slate-600"/> : <Sun className="w-5 h-5 text-slate-300"/>}
          </button>
          <button 
            onClick={() => setActiveTab('history')} 
            className={`p-2 sm:p-3 rounded-full transition duration-300 shadow-sm border ${activeTab === 'history' ? 'bg-indigo-500 text-white border-indigo-400' : 'bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}
            title="History"
          >
            <HistoryIcon className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 sm:p-3 bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 transition duration-300 active:scale-95"
            title="Settings"
          >
            <Settings className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </header>

      {showSettings && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex p-4 sm:p-6 overflow-y-auto animate-fade-in" onClick={() => setShowSettings(false)}>
          <div className="bg-white dark:bg-slate-900 w-full max-w-md m-auto rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6 sm:mb-8 shrink-0">
              <h2 className="text-xl sm:text-2xl font-bold">{t('settings')}</h2>
              <button onClick={() => setShowSettings(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">{t('language')}</h3>
                <div className="grid grid-cols-1 gap-2">
                  <button onClick={() => handleLanguageSelect('en')} className={`p-4 border rounded-2xl flex items-center transition ${i18n.language === 'en' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <Earth className="w-5 h-5 mr-3" /> <span className="font-medium">English</span>
                    {i18n.language === 'en' && <CheckCircle className="w-5 h-5 ml-auto text-indigo-500" />}
                  </button>
                  <button onClick={() => handleLanguageSelect('te')} className={`p-4 border rounded-2xl flex items-center transition ${i18n.language === 'te' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <span className="w-5 h-5 mr-3 flex items-center justify-center font-bold text-lg">అ</span> <span className="font-medium">తెలుగు (Telugu)</span>
                    {i18n.language === 'te' && <CheckCircle className="w-5 h-5 ml-auto text-indigo-500" />}
                  </button>
                  <button onClick={() => handleLanguageSelect('hi')} className={`p-4 border rounded-2xl flex items-center transition ${i18n.language === 'hi' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <span className="w-5 h-5 mr-3 flex items-center justify-center font-bold text-lg">अ</span> <span className="font-medium">हिन्दी (Hindi)</span>
                    {i18n.language === 'hi' && <CheckCircle className="w-5 h-5 ml-auto text-indigo-500" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emotion Tracking Modal */}
      {activeCardId && (
        (() => {
          const detail = getEmotionDetails(activeCardId);
          return (
            <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex p-4 sm:p-6 overflow-y-auto animate-fade-in" onClick={() => setActiveCardId(null)}>
              <div 
                className="bg-white dark:bg-slate-900 w-full max-w-sm m-auto rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 animate-fade-in-up flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header with Color */}
                <div className={`relative p-6 sm:p-8 flex flex-col items-center justify-center bg-gradient-to-br ${detail.color} shrink-0`}>
                  <button onClick={() => setActiveCardId(null)} className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 text-white rounded-full transition backdrop-blur-sm z-10">
                    <X className="w-5 h-5" />
                  </button>
                  <div className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-2xl">
                    <Lottie animationData={detail.anim} loop={true} autoPlay={true} className="w-full h-full object-contain filter" style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.2))' }} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2 sm:mt-4 drop-shadow-md tracking-tight">{t(detail.name)}</h2>
                </div>

                {/* Form area */}
                <div className="p-5 sm:p-6 flex flex-col gap-4 bg-white dark:bg-slate-900 relative z-20">
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      type="date" 
                      value={date} 
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border-2 border-slate-200/50 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 rounded-2xl outline-none transition font-medium text-slate-800 dark:text-slate-200 appearance-none shadow-sm"
                    />
                  </div>

                  <div>
                    <textarea 
                      placeholder={t('notes_placeholder')}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-4 bg-slate-50 dark:bg-slate-950 border-2 border-slate-200/50 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 rounded-2xl outline-none transition min-h-[90px] resize-none text-slate-800 dark:text-slate-200 custom-scrollbar shadow-sm leading-relaxed"
                    ></textarea>
                  </div>

                  <button 
                    onClick={() => handleSaveCard(detail.id)}
                    disabled={!notes.trim()}
                    className={`w-full py-4 rounded-2xl font-extrabold text-lg flex justify-center items-center transition-all duration-300 shadow-xl
                      ${!notes.trim() 
                        ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed shadow-none border border-slate-300/50 dark:border-slate-700/50' 
                        : savedSuccess === detail.id 
                          ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/40 border border-emerald-400'
                          : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-indigo-500/30 border border-indigo-400/50 hover:-translate-y-1 active:scale-[0.98]'}`}
                  >
                    {savedSuccess === detail.id ? (
                      <><CheckCircle className="w-6 h-6 mr-2 animate-bounce flex-shrink-0" /> <span className="truncate">{t('saved_successfully')}</span></>
                    ) : (
                      <><Save className="w-6 h-6 mr-2 flex-shrink-0" /> {t('save')}</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })()
      )}

      {/* Content Area */}
      <main className="flex-1 w-full pt-[72px] sm:pt-[88px] relative z-10 overflow-y-auto overflow-x-hidden flex flex-col">
        
        {activeTab === 'track' && (
          <div className="animate-fade-in flex flex-col relative w-full h-full flex-1 py-4 sm:py-8 justify-center">
            <h2 className="text-xl font-bold mb-4 sm:mb-6 text-center text-slate-700 dark:text-slate-200 shrink-0 px-4">{t('choose_emotion')}</h2>
            
            <div className="w-full overflow-x-auto snap-x snap-mandatory flex gap-6 sm:gap-8 pb-8 pt-4 custom-scrollbar items-center px-[10vw] sm:px-[calc(50vw-200px)] snap-always flex-1">
              {EMOTIONS.map((emotion) => {
                return (
                  <div
                    key={emotion.id}
                    onClick={() => setActiveCardId(emotion.id)}
                    className="snap-center shrink-0 w-[80vw] sm:w-[400px] flex flex-col rounded-[2.5rem] overflow-hidden relative transition-all duration-300 glass-panel dark:glass-panel-dark border-2 border-white/40 dark:border-slate-700/50 shadow-2xl cursor-pointer hover:scale-[1.02] hover:-translate-y-2 opacity-90 hover:opacity-100"
                  >
                    {/* Vibrant gradient background */}
                    <div className={`absolute inset-0 opacity-20 dark:opacity-30 bg-gradient-to-br ${emotion.color}`}></div>
                    
                    {/* Huge Lottie & Title */}
                    <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8 min-h-[30vh] sm:min-h-[350px]">
                      <div className="w-full max-w-[160px] sm:max-w-[250px] drop-shadow-2xl mb-4 sm:mb-6 transform transition-transform duration-500 hover:scale-110">
                        <Lottie 
                          animationData={emotion.anim}  
                          loop={true} 
                          autoPlay={true} 
                          className="w-full h-full object-contain filter" 
                          style={{ filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.2))' }}
                        />
                      </div>
                      <span className="font-extrabold text-3xl sm:text-4xl text-slate-800 dark:text-slate-100 drop-shadow-sm tracking-tight text-center">
                        {t(emotion.name)}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-fade-in max-w-7xl mx-auto px-6 sm:px-10 pb-20">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-slate-700 dark:text-slate-200 flex items-center"><HistoryIcon className="w-8 h-8 mr-3 text-indigo-500" /> {t('history')}</h2>
              <button onClick={() => setActiveTab('track')} className="text-indigo-500 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center">
                <PlusCircle className="w-5 h-5 mr-1"/> {t('track')}
              </button>
            </div>
            
            {history.length === 0 ? (
              <div className="text-center py-24 bg-white/40 dark:bg-slate-800/30 rounded-3xl border border-slate-200 dark:border-slate-800 border-dashed backdrop-blur-sm">
                <div className="w-32 h-32 mx-auto mb-6 opacity-60"><Lottie animationData={sadAnim} loop={false} /></div>
                <p className="text-slate-500 dark:text-slate-400 text-xl font-medium">{t('no_emotions')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {history.map(entry => {
                  const details = getEmotionDetails(entry.emotionId);
                  return (
                    <div key={entry.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col gap-4 hover:shadow-xl transition-all duration-300 group overflow-hidden relative glass-panel dark:glass-panel-dark hover:-translate-y-1">
                      <div className="flex flex-row gap-5 items-center">
                        <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${details.color} flex-shrink-0 flex items-center justify-center p-2 shadow-inner z-10`}>
                          <Lottie animationData={details.anim} loop={true} autoPlay={true} className="w-full h-full drop-shadow-md" />
                        </div>
                        <div className="flex-1 flex flex-col z-10 w-full">
                          <div className="flex justify-between items-center mb-2 w-full">
                            <h3 className="text-2xl font-black dark:text-slate-100 truncate">{t(details.name)}</h3>
                            <span className="text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-full flex-shrink-0">{entry.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium bg-white/50 dark:bg-slate-900/50 p-4 rounded-2xl shadow-inner mt-2">{entry.notes}</p>

                      {/* Delete Action */}
                      <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/80 backdrop-blur-md flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold shadow-xl flex items-center transition-transform hover:scale-105 active:scale-95 text-lg"
                        >
                          <Trash2 className="w-6 h-6 mr-3" /> {t('delete')}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

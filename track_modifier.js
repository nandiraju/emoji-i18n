const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// We need to replace the content of activeTab === 'track' block.
const trackTabStart = content.indexOf(`          {activeTab === 'track' && (`);
const historyTabStart = content.indexOf(`          {activeTab === 'history' && (`);

if (trackTabStart === -1 || historyTabStart === -1) {
  console.log("Could not find boundaries.");
  process.exit(1);
}

const beforeTrack = content.slice(0, trackTabStart);
const afterTrack = content.slice(historyTabStart);

const newTrack = `          {activeTab === 'track' && (
            <div className="animate-fade-in flex flex-col h-full relative">
              <h2 className="text-xl font-bold mb-4 text-center text-slate-700 dark:text-slate-200 shrink-0">{t('choose_emotion')}</h2>
              
              <div className="flex-1 overflow-x-auto snap-x snap-mandatory flex gap-6 pb-8 pt-4 px-[10vw] sm:px-[20vw] custom-scrollbar items-center">
                {EMOTIONS.map((emotion) => {
                  return (
                    <div
                      key={emotion.id}
                      className={\`snap-center shrink-0 w-[80vw] sm:w-[450px] flex flex-col rounded-[2.5rem] overflow-hidden relative transition-all duration-500 glass-panel dark:glass-panel-dark border-2 border-white/20 dark:border-slate-700/30\`}
                    >
                      {/* Vibrant gradient background specific to the emotion */}
                      <div className={\`absolute inset-0 opacity-20 dark:opacity-30 bg-gradient-to-br \${emotion.color}\`}></div>
                      
                      {/* Top Half: Huge Lottie & Title */}
                      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8 min-h-[35vh] sm:min-h-[350px]">
                        <div className="w-full max-w-[200px] sm:max-w-[280px] drop-shadow-2xl transform transition-transform duration-500 hover:scale-110">
                          <Lottie 
                            animationData={emotion.anim} 
                            loop={true} 
                            autoPlay={true} 
                            className="w-full h-full object-contain filter" 
                            style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.15))' }}
                          />
                        </div>
                        <span className="mt-6 font-extrabold text-3xl sm:text-4xl text-slate-800 dark:text-slate-100 drop-shadow-sm tracking-tight">
                          {t(emotion.name)}
                        </span>
                      </div>

                      {/* Bottom Half: Notes, Date, Save */}
                      <div className="relative z-20 bg-white/70 dark:bg-slate-900/80 backdrop-blur-xl border-t border-white/30 dark:border-slate-700/50 p-6 sm:p-8 flex flex-col gap-5 rounded-b-[2.5rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input 
                            type="date" 
                            value={date} 
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-slate-950/50 border-2 border-slate-200/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 rounded-2xl outline-none transition font-medium text-slate-800 dark:text-slate-200 appearance-none backdrop-blur-sm shadow-inner"
                          />
                        </div>

                        <div>
                          <textarea 
                            placeholder={t('notes_placeholder')}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            className="w-full p-5 bg-white/50 dark:bg-slate-950/50 border-2 border-slate-200/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 rounded-2xl outline-none transition min-h-[120px] resize-none text-lg text-slate-800 dark:text-slate-200 custom-scrollbar backdrop-blur-sm shadow-inner leading-relaxed"
                          ></textarea>
                        </div>

                        <button 
                          onClick={() => handleSaveCard(emotion.id)}
                          disabled={!notes.trim()}
                          className={\`w-full py-4 sm:py-5 rounded-2xl font-extrabold text-lg flex justify-center items-center transition-all duration-300 shadow-xl
                            \${!notes.trim() 
                              ? 'bg-slate-200/50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 cursor-not-allowed shadow-none border border-slate-300/50 dark:border-slate-700/50' 
                              : savedSuccess === emotion.id 
                                ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/40 border border-emerald-400'
                                : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-indigo-500/30 border border-indigo-400/50 hover:-translate-y-1 active:scale-[0.98]'}\`}
                        >
                          {savedSuccess === emotion.id ? (
                            <><CheckCircle className="w-6 h-6 mr-2 animate-bounce flex-shrink-0" /> <span className="truncate">{t('saved_successfully')}</span></>
                          ) : (
                            <><Save className="w-6 h-6 mr-2 flex-shrink-0" /> {t('save')}</>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
`;

fs.writeFileSync('src/App.tsx', beforeTrack + newTrack + afterTrack);

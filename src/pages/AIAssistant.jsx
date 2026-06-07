import React, { useState, useEffect } from 'react';
import { 
  Bot, Send, ShieldAlert, Sparkles, BrainCircuit, 
  HelpCircle, Stethoscope, Clock, CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your MedSphere AI Health Assistant. Tell me about your symptoms or medical questions. (Disclaimer: I am not a doctor, please consult a specialist for proper diagnosis).' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);

  const symptomOptions = [
    { label: 'Chest Tightness', response: '⚠️ Warning: Chest tightness could indicate cardiovascular distress. Please consult a Cardiologist (such as Dr. Robert Chen) immediately. If severe, tap the emergency SOS button.' },
    { label: 'Chronic Migraine', response: 'Migraines can have various neurological triggers. I recommend scheduling an consultation with a Neurologist (like Dr. Elena Rostova).' },
    { label: 'Infant Fever', response: 'High fever in infants requires clinical checking. I suggest booking a slot with our Pediatrician (such as Dr. Alisha Patel).' },
    { label: 'Persistent Skin Rash', response: 'Skin rashes might stem from allergic responses or infections. A Dermatologist (such as Dr. Sarah Jenkins) can verify.' }
  ];

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInputVal('');
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      
      // Determine reply based on query matching
      let aiResponse = "Thank you for the query details. Based on the symptoms described, consulting a General Physician (such as Dr. Marcus Vance) is recommended to conduct primary diagnoses.";
      
      const match = symptomOptions.find(opt => 
        text.toLowerCase().includes(opt.label.toLowerCase()) || 
        opt.label.toLowerCase().includes(text.toLowerCase())
      );

      if (match) {
        aiResponse = match.response;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    }, 1200);
  };

  const handleOptionClick = (opt) => {
    handleSendMessage(`Symptom Check: ${opt.label}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-gray-950 dark:text-white flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-primary" /> AI Health Assistant
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Interact with our smart system for initial symptom evaluation and specialist triage recommendations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Chat window panel */}
        <div className="lg:col-span-8 rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4 flex flex-col h-[500px]">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-50 dark:border-gray-850 shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <div>
                <span className="font-extrabold text-xs block">AI Evaluation Core</span>
                <span className="text-[9px] text-emerald-500 font-bold block">● ONLINE</span>
              </div>
            </div>
            <span className="text-[9px] font-extrabold text-gray-400 bg-gray-50 dark:bg-slate-800 px-2 py-0.5 rounded border border-gray-100 dark:border-gray-800">Triage Desk</span>
          </div>

          {/* Message List area */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {msg.sender === 'ai' ? (
                  <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0"><Bot className="h-4 w-4" /></div>
                ) : (
                  <div className="h-7 w-7 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">👤</div>
                )}
                
                <div className={`p-3.5 rounded-2xl leading-relaxed ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-gray-800 rounded-tl-none text-gray-800 dark:text-gray-300'}`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex gap-3 items-center">
                <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0"><Bot className="h-4 w-4" /></div>
                <div className="bg-gray-50 dark:bg-slate-800/40 p-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-800/60 text-[10px] text-gray-400 font-medium">
                  AI is analyzing diagnostics logs...
                </div>
              </div>
            )}
          </div>

          {/* Message Input box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputVal); }}
            className="flex gap-2 pt-3 border-t border-gray-50 dark:border-gray-850 shrink-0"
          >
            <input
              type="text"
              placeholder="Ask a health question (e.g., I have chest pain...)"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-gray-850 rounded-xl px-4 py-2.5 outline-none dark:text-white"
            />
            <button
              type="submit"
              className="p-2.5 bg-primary hover:opacity-90 text-white rounded-xl shadow-sm transition-opacity"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Quick Symptom evaluate shortcuts sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-[32px] glass-panel bg-white dark:bg-slate-900 border border-gray-150 dark:border-gray-800 p-5 space-y-4">
            <h4 className="font-extrabold text-xs text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <Stethoscope className="h-4 w-4" /> Symptom Checker Shortcuts
            </h4>
            
            <div className="flex flex-col gap-2">
              {symptomOptions.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleOptionClick(opt)}
                  className="w-full p-3 bg-gray-50 dark:bg-slate-800/30 border border-gray-100 dark:border-gray-800 rounded-xl text-left text-xs font-bold hover:border-primary/20 transition-all cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-100 dark:border-yellow-900/30 p-4 space-y-2.5">
            <h4 className="font-extrabold text-xs text-yellow-800 dark:text-yellow-400 flex items-center gap-1">
              <ShieldAlert className="h-4.5 w-4.5" /> Clinical Disclaimer
            </h4>
            <p className="text-[9px] text-yellow-800 dark:text-yellow-400 leading-normal">
              AI Symptom evaluation yields general triaging directives. In acute cases of cardiac compression, severe hemorrhage, or infant respirations difficulty, immediately tap the floating emergency SOS console.
            </p>
          </div>
        </aside>

      </div>
    </div>
  );
}

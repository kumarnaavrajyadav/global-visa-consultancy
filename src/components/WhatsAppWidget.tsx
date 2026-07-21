import React, { useState } from 'react';
import { Send, X, MessageSquare, ShieldCheck, Check } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('Senior Immigration Expert');
  const [useWhatsAppWeb, setUseWhatsAppWeb] = useState(false);

  const defaultPhones: { [key: string]: string } = {
    'Senior Immigration Expert': '9779708771755',
    'Academic Counselor': '16722038131'
  };

  const [agentPhones, setAgentPhones] = useState<{ [key: string]: string }>(() => {
    const saved = localStorage.getItem('global_visa_agent_phones');
    try {
      return saved ? JSON.parse(saved) : defaultPhones;
    } catch (e) {
      return defaultPhones;
    }
  });

  const handlePhoneChange = (agentName: string, value: string) => {
    const updated = { ...agentPhones, [agentName]: value };
    setAgentPhones(updated);
    localStorage.setItem('global_visa_agent_phones', JSON.stringify(updated));
  };

  const agents = [
    { name: 'Senior Immigration Expert', role: 'Work & PR pathways', phoneNumber: agentPhones['Senior Immigration Expert'] || '9779708771755', active: true },
    { name: 'Academic Counselor', role: 'Study permits & colleges', phoneNumber: agentPhones['Academic Counselor'] || '16722038131', active: true }
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage) return;

    const currentAgent = agents.find(a => a.name === selectedAgent) || agents[0];
    const baseText = `Hi, I am visiting your Global Visa Consultancy website. I have a question regarding my visa: \n\n"${chatMessage}"`;
    const formattedText = encodeURIComponent(baseText);
    
    // Clean phone number (strictly digits only)
    const cleanPhone = currentAgent.phoneNumber.replace(/\D/g, '');
    
    // Fallback URL if using WhatsApp Web vs Desktop App redirect
    const baseUrl = useWhatsAppWeb 
      ? 'https://web.whatsapp.com/send' 
      : 'https://api.whatsapp.com/send';
    
    const waUrl = `${baseUrl}?phone=${cleanPhone}&text=${formattedText}`;

    // Open WhatsApp link
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setChatMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-end flex-col">
      {/* Floating vertical button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-2 rounded-l shadow-2xl flex items-center gap-2 [writing-mode:vertical-rl] select-none cursor-pointer hover:-translate-x-1 transition-all text-[11px] uppercase tracking-wider"
        >
          {/* Custom SVG WhatsApp Logo */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 rotate-90 my-1">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span>Chat on WhatsApp</span>
        </button>
      )}

      {/* Embedded Live Chat Drawer */}
      {isOpen && (
        <div className="bg-white border border-brand-blue/15 rounded-xl shadow-2xl w-80 mr-4 overflow-hidden flex flex-col z-50 animate-in slide-in-from-right-4 duration-200 text-brand-blue">
          {/* Drawer Header */}
          <div className="bg-brand-blue text-white p-4 relative border-b border-brand-blue/10">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-brand-blue-dark rounded-lg text-white/75 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wide">Global Visa</h4>
                <p className="text-[9px] text-emerald-300 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span>Replies instantly</span>
                </p>
              </div>
            </div>
          </div>

          {/* Drawer Body */}
          <div className="p-4 space-y-4 bg-white max-h-72 overflow-y-auto">
            <div className="bg-brand-blue-light/50 p-3 rounded border border-brand-blue/10 text-xs text-brand-blue/70 leading-relaxed font-normal">
              Hello there! 👋 We help you get student visas, work permits, and travel visas instantly. Select an agent to start chatting on WhatsApp:
            </div>

            {/* Agent Selectors */}
            <div className="space-y-2">
              {agents.map((agent) => (
                <div
                  key={agent.name}
                  onClick={() => setSelectedAgent(agent.name)}
                  className={`p-3 rounded border transition-all cursor-pointer flex items-center justify-between ${
                    selectedAgent === agent.name
                      ? 'border-emerald-500 bg-emerald-50/50'
                      : 'border-brand-blue/10 bg-white hover:border-brand-blue/20'
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-brand-blue">{agent.name}</p>
                    <p className="text-[10px] text-brand-blue/50 mt-0.5">{agent.role}</p>
                  </div>
                  {selectedAgent === agent.name && (
                    <span className="w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3px]" />
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Custom Support Number config */}
            <div className="mt-4 pt-4 border-t border-brand-blue/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-brand-blue/60 uppercase tracking-wider">
                  Agent Phone Number
                </span>
                <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                  Configurable
                </span>
              </div>
              <input
                type="text"
                placeholder="e.g. 9779801234567"
                value={agentPhones[selectedAgent] || ''}
                onChange={(e) => handlePhoneChange(selectedAgent, e.target.value)}
                className="w-full bg-white border border-brand-blue/15 rounded px-3 py-2 text-xs font-mono text-brand-blue focus:outline-none focus:border-brand-gold"
              />
              <p className="text-[9.5px] text-brand-blue/50 leading-relaxed">
                If the default number has routing issues, update this field with any registered WhatsApp number to test/use. Include the country code without spaces or symbols (e.g. <strong>97798XXXXXXXX</strong>).
              </p>

              {/* WhatsApp Web Toggle for troubleshooting native app routing errors */}
              <div className="flex items-center gap-2 pt-2 border-t border-brand-blue/5">
                <input
                  type="checkbox"
                  id="toggle-whatsapp-web"
                  checked={useWhatsAppWeb}
                  onChange={(e) => setUseWhatsAppWeb(e.target.checked)}
                  className="w-3.5 h-3.5 accent-emerald-600 border border-brand-blue/15 rounded cursor-pointer"
                />
                <label
                  htmlFor="toggle-whatsapp-web"
                  className="text-[9px] font-bold text-brand-blue/60 uppercase tracking-wider cursor-pointer select-none hover:text-brand-blue"
                >
                  Use WhatsApp Web (Bypasses Native App Bug)
                </label>
              </div>
            </div>
          </div>

          {/* Chat form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-brand-blue/10 bg-white flex gap-1.5">
            <input
              type="text"
              required
              placeholder="Type your question..."
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 bg-white border border-brand-blue/15 rounded px-3 py-2 text-xs text-brand-blue placeholder-brand-blue/30 focus:outline-none focus:border-brand-gold"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded flex items-center justify-center cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

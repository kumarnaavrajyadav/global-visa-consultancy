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
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.13-1.347a9.954 9.954 0 004.88 1.28h.005c5.505 0 9.99-4.478 9.992-9.985A9.993 9.993 0 0012.012 2zm5.835 14.12c-.256.726-1.5 1.332-2.053 1.393-.505.056-1.166.082-1.879-.145a9.7 9.7 0 01-4.048-2.525c-1.353-1.353-2.316-2.935-2.617-3.428-.3-.493-.016-.76.242-1.02.232-.234.493-.57.74-.855.247-.285.329-.482.493-.805.165-.323.082-.605-.04-.847-.123-.242-1.107-2.666-1.517-3.655-.4-.963-.805-.83-1.107-.847H5.91a1.905 1.905 0 00-1.385.645C4.017 8.163 3.5 9.388 3.5 10.875c0 2.94 2.141 5.64 2.441 6.043.3.403 4.212 6.432 10.203 9.014 1.425.614 2.538.98 3.411 1.258a8.2 8.2 0 003.771.237c1.144-.17 2.37-.97 2.707-1.86a3.3 3.3 0 00.233-1.86c-.105-.164-.385-.262-.84-.487z" />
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
                  <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.964 9.964 0 001.333 4.993L2 22l5.13-1.347a9.954 9.954 0 004.88 1.28h.005c5.505 0 9.99-4.478 9.992-9.985A9.993 9.993 0 0012.012 2zm5.835 14.12c-.256.726-1.5 1.332-2.053 1.393-.505.056-1.166.082-1.879-.145a9.7 9.7 0 01-4.048-2.525c-1.353-1.353-2.316-2.935-2.617-3.428-.3-.493-.016-.76.242-1.02.232-.234.493-.57.74-.855.247-.285.329-.482.493-.805.165-.323.082-.605-.04-.847-.123-.242-1.107-2.666-1.517-3.655-.4-.963-.805-.83-1.107-.847H5.91a1.905 1.905 0 00-1.385.645C4.017 8.163 3.5 9.388 3.5 10.875c0 2.94 2.141 5.64 2.441 6.043.3.403 4.212 6.432 10.203 9.014 1.425.614 2.538.98 3.411 1.258a8.2 8.2 0 003.771.237c1.144-.17 2.37-.97 2.707-1.86a3.3 3.3 0 00.233-1.86c-.105-.164-.385-.262-.84-.487z" />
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

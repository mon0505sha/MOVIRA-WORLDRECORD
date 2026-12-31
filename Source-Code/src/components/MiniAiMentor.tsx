import React, { useState } from 'react';
import { Bot, Play, Send, Sparkles } from 'lucide-react';
import type { FolkDance } from '../models/danceModels';
import { askMoviraMentor } from '../utils/moviraMentorAgent';

interface ChatMessage {
  id: string;
  sender: 'user' | 'mentor';
  text: string;
  relatedDance?: FolkDance;
  suggestions?: string[];
}

interface MiniAiMentorProps {
  onOpenDance: (dance: FolkDance) => void;
}

export const MiniAiMentor: React.FC<MiniAiMentorProps> = ({ onOpenDance }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'mentor',
      text: 'Namaste! I am Movira Mini-AI Mentor. Ask me any doubt about folk dance steps, Araimandi posture, costumes, instruments, or rhythm BPM!',
      suggestions: [
        'How do I hold Araimandi in Bharathanatyam?',
        'What instruments are used in Karagattam?',
        'Beginner dances to start with',
      ],
    },
  ]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const reply = askMoviraMentor(trimmed);
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const mentorMsg: ChatMessage = {
      id: `m_${Date.now() + 1}`,
      sender: 'mentor',
      text: reply.answer,
      relatedDance: reply.relatedDance,
      suggestions: reply.suggestions,
    };

    setMessages((prev) => [...prev, userMsg, mentorMsg]);
    setInput('');
  };

  const latestSuggestions =
    [...messages].reverse().find((m) => m.sender === 'mentor' && m.suggestions?.length)?.suggestions ?? [];

  return (
    <div className="card" style={{ padding: 16, marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            className="icon-badge"
            style={{
              width: 38,
              height: 38,
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              color: '#ffffff',
            }}
          >
            <Bot size={19} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15 }}>Movira Mini-AI Mentor</div>
            <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 700 }}>
              ● Online Offline-Ready Assistant
            </div>
          </div>
        </div>
        <Sparkles size={17} color="var(--secondary)" />
      </div>

      {/* Chat History */}
      <div
        style={{
          maxHeight: 250,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          padding: '8px 4px',
          marginBottom: 10,
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '88%',
              padding: '10px 12px',
              borderRadius: 14,
              fontSize: 13,
              lineHeight: 1.45,
              whiteSpace: 'pre-line',
              background: msg.sender === 'user' ? 'var(--primary)' : 'var(--surface-alt)',
              color: msg.sender === 'user' ? '#ffffff' : 'var(--text)',
            }}
          >
            {msg.text.replace(/\*\*/g, '')}
            {msg.relatedDance && (
              <div style={{ marginTop: 8 }}>
                <button
                  type="button"
                  className="btn btn-tonal"
                  style={{ padding: '6px 10px', fontSize: 12 }}
                  onClick={() => onOpenDance(msg.relatedDance!)}
                >
                  <Play size={12} fill="currentColor" /> Open {msg.relatedDance.name}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Prompt Chips */}
      {latestSuggestions.length > 0 && (
        <div className="h-scroll" style={{ marginBottom: 10 }}>
          {latestSuggestions.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => sendQuestion(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        style={{ display: 'flex', gap: 8 }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a dance doubt (e.g. Karagattam balance)..."
          style={{
            flex: 1,
            padding: '10px 12px',
            borderRadius: 12,
            border: '1px solid var(--border)',
            background: 'var(--surface-alt)',
            color: 'var(--text)',
            fontSize: 13,
            outline: 'none',
          }}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '10px 14px' }} aria-label="Ask mentor">
          <Send size={15} />
        </button>
      </form>
    </div>
  );
};

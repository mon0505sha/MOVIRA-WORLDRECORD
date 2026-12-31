import { describe, expect, it } from 'vitest';
import { askMoviraMentor } from './moviraMentorAgent';

describe('Movira Mini-AI Mentor Agent', () => {
  it('answers Bharathanatyam posture & Araimandi doubts accurately', () => {
    const reply = askMoviraMentor('How do I hold Araimandi in Bharathanatyam?');
    expect(reply.relatedDance?.id).toBe('bharathanatyam');
    expect(reply.answer).toContain('Araimandi');
    expect(reply.suggestions.length).toBeGreaterThan(0);
  });

  it('answers Karagattam instrument questions', () => {
    const reply = askMoviraMentor('What instruments are used in Karagattam?');
    expect(reply.relatedDance?.id).toBe('karagattam');
    expect(reply.answer).toContain('Thavil');
  });

  it('handles general beginner and empty queries gracefully without error', () => {
    const emptyReply = askMoviraMentor('   ');
    expect(emptyReply.answer.length).toBeGreaterThan(10);

    const beginnerReply = askMoviraMentor('Which dance is best for a beginner?');
    expect(beginnerReply.answer).toContain('0.75x');
  });
});

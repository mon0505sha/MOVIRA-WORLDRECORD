import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { FolkDance } from '../models/danceModels';

export interface MentorReply {
  answer: string;
  relatedDance?: FolkDance;
  suggestions: string[];
}

/**
 * Offline-first Mini-AI Folk Dance Mentor that clarifies user doubts about
 * steps, posture, mudras, rhythms, costumes, instruments, and practice tips.
 */
export function askMoviraMentor(rawQuestion: string): MentorReply {
  const q = rawQuestion.trim().toLowerCase();
  if (!q) {
    return {
      answer:
        'Ask me anything about Bharathanatyam, Karagattam, Kummi, Kolattam, Oyilattam, Mayilattam, Bhangra, Garba, rhythm BPM, or posture!',
      suggestions: [
        'How do I hold Araimandi in Bharathanatyam?',
        'What instruments are used in Karagattam?',
        'Tips for balancing in Mayilattam',
      ],
    };
  }

  // Find mentioned dance
  const matchedDance = FOLK_DANCE_CATALOG.find((d) => {
    const nameLower = d.name.toLowerCase();
    return (
      q.includes(nameLower) ||
      q.includes(d.id.replace('_', ' ')) ||
      (d.id === 'bharathanatyam' && q.includes('bharatanatyam')) ||
      (d.id === 'sevillanas' && q.includes('flamenco')) ||
      (d.id === 'irish_reel' && q.includes('irish')) ||
      (d.id === 'samba_roda' && q.includes('samba')) ||
      (d.id === 'hula_kahiko' && q.includes('hula'))
    );
  });

  if (matchedDance) {
    if (q.includes('costume') || q.includes('attire') || q.includes('dress') || q.includes('wear')) {
      return {
        answer: `**${matchedDance.name} Traditional Attire:** ${matchedDance.traditionalAttire}`,
        relatedDance: matchedDance,
        suggestions: [
          `What instruments accompany ${matchedDance.name}?`,
          `How do I start ${matchedDance.name} steps?`,
          `Why is ${matchedDance.name} culturally important?`,
        ],
      };
    }

    if (q.includes('instrument') || q.includes('music') || q.includes('drum') || q.includes('bpm') || q.includes('rhythm')) {
      return {
        answer: `**${matchedDance.name} Music & Rhythm:** Played in **${matchedDance.rhythmMeter}** around **${matchedDance.defaultBpm} BPM** using ${matchedDance.instruments.join(', ')}.`,
        relatedDance: matchedDance,
        suggestions: [
          `What is the first step in ${matchedDance.name}?`,
          `Common mistakes in ${matchedDance.name}`,
          `Tell me a fact about ${matchedDance.name}`,
        ],
      };
    }

    if (q.includes('mistake') || q.includes('tip') || q.includes('posture') || q.includes('balance') || q.includes('how') || q.includes('step') || q.includes('araimandi')) {
      const step = matchedDance.steps[0];
      return {
        answer: `**${matchedDance.name} Coaching (${step.title}):**\n• Posture: ${step.postureCue}\n• Arms & Hands: ${step.armAndHandCue}\n• Avoid: ${step.commonMistake}\n• Pro Tip: ${step.proTip}`,
        relatedDance: matchedDance,
        suggestions: [
          `What should I wear for ${matchedDance.name}?`,
          `What instruments are used in ${matchedDance.name}?`,
          `Tell me a fun fact about ${matchedDance.name}`,
        ],
      };
    }

    if (q.includes('fact') || q.includes('history') || q.includes('origin') || q.includes('why') || q.includes('important')) {
      return {
        answer: `**${matchedDance.name} (${matchedDance.origin}, ${matchedDance.country}):** ${matchedDance.culturalImportance} Fun fact: ${matchedDance.interestingFacts[0]}`,
        relatedDance: matchedDance,
        suggestions: [
          `How do I practice ${matchedDance.name} posture?`,
          `What instruments are used in ${matchedDance.name}?`,
        ],
      };
    }

    const firstStep = matchedDance.steps[0];
    return {
      answer: `**${matchedDance.name}** comes from **${matchedDance.origin}, ${matchedDance.country}** (${matchedDance.rhythmMeter}, ${matchedDance.defaultBpm} BPM). Start with **${firstStep.title}**: ${firstStep.proTip}`,
      relatedDance: matchedDance,
      suggestions: [
        `Posture & tips for ${matchedDance.name}`,
        `Costumes for ${matchedDance.name}`,
        `Instruments in ${matchedDance.name}`,
      ],
    };
  }

  // General technique questions
  if (q.includes('beginner') || q.includes('start') || q.includes('easy')) {
    const beginnerDances = FOLK_DANCE_CATALOG.filter((d) => d.difficulty === 'Beginner')
      .slice(0, 4)
      .map((d) => d.name)
      .join(', ');
    return {
      answer: `Great beginner-friendly traditions to start with are **${beginnerDances}**. Open any dance and use the **0.75x tempo** + **Mirror Mode** in the Lesson Player to master counts comfortably!`,
      suggestions: [
        'How do I start Kummi?',
        'How do I start Bhangra?',
        'How does Mirror Mode help?',
      ],
    };
  }

  if (q.includes('bpm') || q.includes('tempo') || q.includes('metronome') || q.includes('rhythm')) {
    return {
      answer:
        'Use the **Practice Studio Metronome** to lock your footwork to the beat (60–160 BPM). Start at **0.75x speed** in the Lesson Player until your transitions feel natural, then move up to **1x** and **1.25x**.',
      suggestions: [
        'What is the BPM for Bharathanatyam?',
        'What instruments are used in Garba?',
        'Beginner dances to start with',
      ],
    };
  }

  if (q.includes('mirror') || q.includes('posture') || q.includes('knee') || q.includes('balance')) {
    return {
      answer:
        'Keep your knees softly bent to absorb landings, stack your spine tall over your hips, and toggle **Mirror Mode** in the Lesson Player so Left/Right foot markers match your reflection.',
      suggestions: [
        'Tips for Karagattam balance',
        'How do I hold Araimandi in Bharathanatyam?',
        'How do I practice Bhangra Chaal?',
      ],
    };
  }

  return {
    answer:
      'I can help you with any of Movira’s 17 folk & classical dances—including **Bharathanatyam, Karagattam, Kummi, Kolattam, Oyilattam, Mayilattam, Bhangra, and Garba**. Try asking about a specific dance’s posture, steps, costumes, instruments, or rhythm!',
    suggestions: [
      'How do I hold Araimandi in Bharathanatyam?',
      'What instruments are used in Karagattam?',
      'Beginner dances to start with',
    ],
  };
}

'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Sparkles,
  Lightbulb,
  Code2,
  AlertTriangle,
  FileCode,
  Bot,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { QUICK_ACTIONS, HINT_LEVELS } from '../prompts/mentor-prompts';
import { useLearningMemory } from '@/features/memory/LearningMemoryProvider';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MentorChatProps {
  isOpen: boolean;
  onClose: () => void;
  problemTitle?: string;
}

const MOCK_RESPONSES: Record<string, string> = {
  hint: `Great question! Let me nudge you in the right direction 🤔\n\nThink about this: **what happens when you look at the problem from the end instead of the beginning?**\n\nSometimes the key insight is about the direction you traverse the data. Have you tried working backwards from the desired output?`,
  'explain-approach': `Looking at your approach, I can see you're using a **brute force** method — checking every possible combination.\n\nThis works correctly, but it's O(n²) in time complexity. You're on the right track with the logic, but there's a way to reduce this to O(n) using a specific data structure.\n\nYour edge case handling is solid though! 👍`,
  'whats-wrong': `I notice a potential issue in your logic. Let me ask you this:\n\n**What happens when your input contains duplicate values?**\n\nTry running through your code mentally with the input \`[2, 2, 3, 1]\` and target \`4\`. Does it return the correct indices?\n\nAlso check: are you handling the case where the same element is used twice?`,
  pseudocode: `Here's a high-level pseudocode approach:\n\n\`\`\`\nfunction solve(input):\n    initialize a lookup structure\n    \n    for each element in input:\n        calculate what complement we need\n        if complement exists in lookup:\n            we found our answer!\n        add current element to lookup\n    \n    return "no solution found"\n\`\`\`\n\nThe key insight is: **instead of looking forward, look back at what you've already seen.**`,
};

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="h-2 w-2 rounded-full bg-violet-400"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

function HintLevelIndicator({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium text-slate-400">Hint Level</span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((l) => (
          <motion.div
            key={l}
            className={cn(
              'h-2 w-2 rounded-full transition-colors duration-300',
              l <= level
                ? l >= 4
                  ? 'bg-amber-500'
                  : 'bg-violet-500'
                : 'bg-slate-700'
            )}
            animate={l === level ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        ))}
      </div>
      <span className="text-xs font-mono text-slate-500">
        {level}/5 — {HINT_LEVELS[level - 1]?.name}
      </span>
    </div>
  );
}

export default function MentorChat({
  isOpen,
  onClose,
  problemTitle = 'Two Sum',
}: MentorChatProps) {
  const { state } = useLearningMemory();
  
  const getInitialMessage = () => {
    const personality = state?.preferences?.aiPersonality || "Friendly Teacher";
    const lang = state?.preferences?.preferredLanguage || "Python";
    
    let intro = `Hi! I'm your AI mentor for **"${problemTitle}"** 🧠`;
    if (personality === "Strict Interviewer") intro = `Hello. I will be evaluating your approach to **"${problemTitle}"** in ${lang}. ⏱️`;
    if (personality === "Motivational Coach") intro = `LET'S GO! 🔥 Time to totally crush **"${problemTitle}"** in ${lang}! You've got this!`;
    if (personality === "Senior Engineer") intro = `Hey there. Let's look at **"${problemTitle}"** together. Keep clean code and performance in mind. 💻`;
    
    return `${intro}\n\nI'm here to guide you — not give away the answer. Use the quick actions below, or ask me anything!\n\nYou're currently at **Hint Level 1** (Socratic Mode). I'll ask guiding questions to help you think through the problem.`;
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: getInitialMessage(),
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hintLevel, setHintLevel] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Update initial message if personality changes
  useEffect(() => {
    setMessages(prev => {
      const newMsgs = [...prev];
      if (newMsgs.length > 0 && newMsgs[0].id === '1') {
        newMsgs[0].content = getInitialMessage();
      }
      return newMsgs;
    });
  }, [state?.preferences?.aiPersonality, state?.preferences?.preferredLanguage, problemTitle]);

  const simulateResponse = useCallback(
    (actionId?: string) => {
      setIsTyping(true);
      const delay = 1200 + Math.random() * 800;

      setTimeout(() => {
        const responseContent =
          actionId && MOCK_RESPONSES[actionId]
            ? MOCK_RESPONSES[actionId]
            : `That's a great question! Let me think about this with you.\n\nBased on what you've described, consider the **relationship between the elements**. Is there a mathematical property you can exploit?\n\nTry thinking about it this way: if you know one value, can you immediately determine what the other value must be?`;

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: 'assistant',
            content: responseContent,
            timestamp: new Date(),
          },
        ]);
        setIsTyping(false);
      }, delay);
    },
    []
  );

  const handleSend = useCallback(() => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    simulateResponse();
  }, [input, simulateResponse]);

  const handleQuickAction = useCallback(
    (actionId: string, label: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: label,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);

      if (actionId === 'hint') {
        setHintLevel((prev) => Math.min(prev + 1, 5));
      }

      simulateResponse(actionId);
    },
    [simulateResponse]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const renderMessageContent = (content: string) => {
    // Simple markdown-like rendering for bold and code
    const parts = content.split(/(\*\*.*?\*\*|`[^`]+`|\n)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`') && !part.startsWith('```')) {
        return (
          <code
            key={i}
            className="rounded bg-slate-700/80 px-1.5 py-0.5 font-mono text-xs text-emerald-400"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part === '\n') return <br key={i} />;
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950/95 shadow-2xl backdrop-blur-xl sm:max-w-lg"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/20">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    AI Mentor
                  </h2>
                  <p className="text-xs text-slate-400">{problemTitle}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Hint Level Indicator */}
            <div className="border-b border-slate-800/50 px-5 py-2.5">
              <HintLevelIndicator level={hintLevel} />
              <AnimatePresence>
                {hintLevel >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2"
                  >
                    <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0 text-amber-500" />
                    <span className="text-xs text-amber-400">
                      {hintLevel === 5
                        ? 'Full solution revealed. Try solving similar problems independently!'
                        : 'Approaching full solution. Try solving it yourself first!'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      'flex gap-2.5',
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500">
                        <Sparkles className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                        message.role === 'user'
                          ? 'rounded-br-md bg-violet-600 text-white'
                          : 'rounded-bl-md border border-slate-800 bg-slate-800/80 text-slate-200'
                      )}
                    >
                      {renderMessageContent(message.content)}
                    </div>
                    {message.role === 'user' && (
                      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-slate-700">
                        <User className="h-3.5 w-3.5 text-slate-300" />
                      </div>
                    )}
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2.5"
                  >
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500">
                      <Sparkles className="h-3.5 w-3.5 text-white" />
                    </div>
                    <div className="rounded-2xl rounded-bl-md border border-slate-800 bg-slate-800/80">
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="border-t border-slate-800/50 px-4 py-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {QUICK_ACTIONS.map((action) => {
                  const icons: Record<string, React.ReactNode> = {
                    hint: <Lightbulb className="h-3.5 w-3.5" />,
                    'explain-approach': <Code2 className="h-3.5 w-3.5" />,
                    'whats-wrong': <AlertTriangle className="h-3.5 w-3.5" />,
                    pseudocode: <FileCode className="h-3.5 w-3.5" />,
                  };

                  return (
                    <button
                      key={action.id}
                      onClick={() =>
                        handleQuickAction(action.id, action.label)
                      }
                      disabled={isTyping}
                      className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300 disabled:opacity-50"
                    >
                      {icons[action.id]}
                      {action.label}
                    </button>
                  );
                })}
              </div>

              {/* Input */}
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask your mentor..."
                  disabled={isTyping}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 disabled:opacity-50"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white transition-all hover:shadow-lg hover:shadow-violet-500/25 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

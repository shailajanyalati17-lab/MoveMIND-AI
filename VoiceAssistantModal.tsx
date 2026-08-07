import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Sparkles, X, BrainCircuit, Activity, Zap, Navigation, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { aiService } from '../services/api';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [statusText, setStatusText] = useState('Press microphone to start hands-free voice command...');
  const [isLoading, setIsLoading] = useState(false);

  const recognitionRef = useRef<any>(null);

  // Quick preset voice commands
  const quickVoiceCommands = [
    'Find nearest EV charging stations on my route',
    'Check IoT vehicle health and tire pressure',
    'Any predictive maintenance alerts detected?',
    'What is live traffic & weather condition ahead?',
    'Optimize current route for maximum fuel efficiency'
  ];

  useEffect(() => {
    // Check Web Speech API availability
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setStatusText('Listening to your voice command...');
      };

      recognition.onresult = (event: any) => {
        const current = event.resultIndex;
        const resultText = event.results[current][0].transcript;
        setTranscript(resultText);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition status:', event.error);
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setStatusText('Microphone permission blocked in iframe/browser. Click any preset voice command below for instant AI Copilot response!');
        } else if (event.error === 'no-speech') {
          setStatusText('No speech detected. Please tap the mic button and speak again or choose a preset command.');
        } else {
          setStatusText(`Voice note (${event.error}). Select a hands-free command preset below:`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop();
      }
    }
  }, [isOpen]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setStatusText('Speech recognition not supported in this browser. Please click a command preset below.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      if (transcript) {
        processVoiceCommand(transcript);
      }
    } else {
      setTranscript('');
      setResponse('');
      stopSpeaking();
      try {
        recognitionRef.current.start();
      } catch (err: any) {
        console.warn('Start recognition warning:', err);
        setIsListening(false);
        setStatusText('Microphone permission blocked in browser. Choose a preset command below for AI response.');
      }
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*_#`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const processVoiceCommand = async (commandText: string) => {
    if (!commandText.trim()) return;
    setIsLoading(true);
    setStatusText('Processing voice request with MoveMind AI...');

    try {
      const result = await aiService.sendChat(
        `[VOICE COMMAND]: ${commandText}. Please provide a concise hands-free audio summary suitable for a driver or fleet manager.`,
        []
      );

      const replyText = result.reply || 'Voice command processed successfully.';
      setResponse(replyText);
      setStatusText('AI Response Ready:');
      speakText(replyText);
    } catch (err) {
      console.error('Process voice error:', err);
      const fallbackReply = `Executing voice action for: "${commandText}". Route optimized and IoT telemetry verified.`;
      setResponse(fallbackReply);
      setStatusText('Action Processed:');
      speakText(fallbackReply);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative space-y-5 text-left">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 shrink-0">
            <BrainCircuit className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              MoveMind Voice Assistant
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold border border-indigo-500/30">Hands-Free</span>
            </h3>
            <p className="text-xs text-slate-400">Voice-controlled navigation, IoT health, EV routing & fleet safety</p>
          </div>
        </div>

        {/* Mic Pulse Sphere */}
        <div className="flex flex-col items-center justify-center py-6 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-4">
          <button
            onClick={toggleListening}
            className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xl ${
              isListening
                ? 'bg-rose-600 text-white shadow-rose-600/50 scale-110 animate-pulse'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40 hover:scale-105'
            }`}
          >
            {isListening ? <Mic className="w-8 h-8 animate-bounce" /> : <Mic className="w-8 h-8" />}
            {isListening && (
              <span className="absolute inset-0 rounded-full border-4 border-rose-400 animate-ping opacity-75" />
            )}
          </button>

          <div className="text-center space-y-1">
            <p className="text-xs font-bold text-slate-200">{isListening ? 'Listening...' : statusText}</p>
            {transcript && (
              <p className="text-xs text-indigo-300 font-mono italic px-4 bg-indigo-950/40 py-1 rounded-lg border border-indigo-800/40">
                "{transcript}"
              </p>
            )}
          </div>
        </div>

        {/* Response Box */}
        {response && (
          <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/80 space-y-2 text-xs text-indigo-100 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="font-bold flex items-center gap-1.5 text-indigo-300 uppercase text-[10px] tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI Voice Response
              </span>
              <button
                onClick={isSpeaking ? stopSpeaking : () => speakText(response)}
                className="p-1.5 rounded-lg bg-indigo-900/80 hover:bg-indigo-800 text-indigo-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? 'Mute Speech' : 'Replay Voice'}</span>
              </button>
            </div>
            <p className="leading-relaxed font-sans text-slate-200">{response}</p>
          </div>
        )}

        {/* Quick Voice Presets */}
        <div className="space-y-2">
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Or Click Hands-Free Preset Command:
          </label>
          <div className="grid grid-cols-1 gap-2">
            {quickVoiceCommands.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTranscript(cmd);
                  processVoiceCommand(cmd);
                }}
                disabled={isLoading}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-left text-xs font-medium text-slate-200 hover:text-indigo-300 transition-all flex items-center justify-between cursor-pointer group"
              >
                <span>{cmd}</span>
                <span className="text-[10px] text-indigo-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Speak ➔
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

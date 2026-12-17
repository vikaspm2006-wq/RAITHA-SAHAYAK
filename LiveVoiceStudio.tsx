import React, { useState, useEffect, useRef } from 'react';
import { useLanguage, SUPPORTED_LANGUAGES } from '../i18n/LanguageContext';
import { Mic, MicOff, Volume2, Globe, Radio, Sparkles, ShieldCheck, RefreshCw } from 'lucide-react';

function pcmToBase64(float32Array: Float32Array): string {
  const int16Array = new Int16Array(float32Array.length);
  for (let i = 0; i < float32Array.length; i++) {
    const s = Math.max(-1, Math.min(1, float32Array[i]));
    int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  const uint8Array = new Uint8Array(int16Array.buffer);
  let binary = '';
  const chunkSize = 8192;
  for (let i = 0; i < uint8Array.length; i += chunkSize) {
    const chunk = uint8Array.subarray(i, i + chunkSize);
    for (let j = 0; j < chunk.length; j++) {
      binary += String.fromCharCode(chunk[j]);
    }
  }
  return btoa(binary);
}

function base64ToPcm(base64: string): Float32Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const int16Array = new Int16Array(bytes.buffer);
  const float32Array = new Float32Array(int16Array.length);
  for (let i = 0; i < int16Array.length; i++) {
    float32Array[i] = int16Array[i] / (int16Array[i] < 0 ? 0x8000 : 0x7FFF);
  }
  return float32Array;
}

export const LiveVoiceStudio: React.FC<{ onSpeakText?: (text: string, lang?: string) => void }> = () => {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState<'chat' | 'translate'>('chat');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [targetLang, setTargetLang] = useState<string>('en');
  const [transcripts, setTranscripts] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([]);
  const [statusText, setStatusText] = useState<string>('Ready to connect Live Gemini Voice');

  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);

  const startSession = async () => {
    try {
      setStatusText('Connecting to Gemini Live API...');
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/api/live/${mode === 'chat' ? 'chat' : 'translate'}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = async () => {
        setIsConnected(true);
        setStatusText(mode === 'chat' ? 'Live Voice Conversation Active (Gemini 4 Live)' : `Live Speech Translation Active (${targetLang})`);
        if (mode === 'translate') {
          ws.send(JSON.stringify({ targetLang }));
        }

        try {
          const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
          const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
          inputAudioCtxRef.current = inputCtx;
          outputAudioCtxRef.current = outputCtx;
          nextStartTimeRef.current = outputCtx.currentTime;

          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;

          const source = inputCtx.createMediaStreamSource(stream);
          sourceRef.current = source;
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;

          processor.onaudioprocess = (e) => {
            if (ws.readyState === WebSocket.OPEN) {
              const inputData = e.inputBuffer.getChannelData(0);
              const b64 = pcmToBase64(inputData);
              ws.send(JSON.stringify({ audio: b64 }));
            }
          };

          source.connect(processor);
          processor.connect(inputCtx.destination);
        } catch (err: any) {
          setStatusText(`Microphone access error: ${err?.message || err}`);
        }
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.inputTranscript) {
            setTranscripts((prev) => [...prev, { sender: 'user', text: data.inputTranscript }]);
          }
          if (data.outputTranscript || data.transcript) {
            setTranscripts((prev) => [...prev, { sender: 'ai', text: data.outputTranscript || data.transcript }]);
          }
          if (data.audio && outputAudioCtxRef.current) {
            const outCtx = outputAudioCtxRef.current;
            const float32 = base64ToPcm(data.audio);
            const audioBuffer = outCtx.createBuffer(1, float32.length, 24000);
            audioBuffer.getChannelData(0).set(float32);

            const sourceNode = outCtx.createBufferSource();
            sourceNode.buffer = audioBuffer;
            sourceNode.connect(outCtx.destination);

            const currentTime = outCtx.currentTime;
            if (nextStartTimeRef.current < currentTime) {
              nextStartTimeRef.current = currentTime;
            }
            sourceNode.start(nextStartTimeRef.current);
            nextStartTimeRef.current += audioBuffer.duration;
          }
        } catch {}
      };

      ws.onerror = () => {
        setStatusText('Live session connection error');
      };

      ws.onclose = () => {
        stopSession();
      };
    } catch (err: any) {
      setStatusText(`Failed to start: ${err?.message || err}`);
    }
  };

  const stopSession = () => {
    if (wsRef.current) {
      try { wsRef.current.close(); } catch {}
      wsRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (processorRef.current) {
      try { processorRef.current.disconnect(); } catch {}
      processorRef.current = null;
    }
    if (sourceRef.current) {
      try { sourceRef.current.disconnect(); } catch {}
      sourceRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      try { inputAudioCtxRef.current.close(); } catch {}
      inputAudioCtxRef.current = null;
    }
    if (outputAudioCtxRef.current) {
      try { outputAudioCtxRef.current.close(); } catch {}
      outputAudioCtxRef.current = null;
    }
    setIsConnected(false);
    setStatusText('Live session ended');
  };

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-950 rounded-3xl text-white p-6 sm:p-8 shadow-xl border border-emerald-700/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini Live API Voice & Translation Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
            {mode === 'chat' ? 'Real-Time Voice Conversation (Gemini 4 Live)' : 'Real-Time Speech-to-Speech Translation'}
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
            {mode === 'chat'
              ? 'Have a natural, low-latency spoken conversation with the AI agricultural advisor in real time.'
              : 'Speak into your microphone and instantly translate your speech into any target Indian or global language with live audio output.'}
          </p>

          <div className="flex items-center gap-3 pt-2 flex-wrap">
            <button
              onClick={() => {
                stopSession();
                setMode(mode === 'chat' ? 'translate' : 'chat');
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all border border-white/20 flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
              <span>Switch to {mode === 'chat' ? 'Live Translation Studio' : 'Live Voice Chat'}</span>
            </button>

            {mode === 'translate' && (
              <div className="flex items-center gap-2 bg-emerald-900/80 px-3 py-1.5 rounded-xl border border-emerald-700">
                <Globe className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-semibold">Target:</span>
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="bg-emerald-950 text-white text-xs font-bold rounded-lg px-2.5 py-1 border border-emerald-600 focus:outline-hidden"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName} ({l.name})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Studio Console */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-xs ${
              isConnected ? 'bg-emerald-500 text-emerald-950 animate-pulse' : 'bg-slate-100 text-slate-500'
            }`}>
              {isConnected ? <Radio className="w-6 h-6 animate-spin" /> : <Mic className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {isConnected ? 'Session Active & Streaming' : 'Session Disconnected'}
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{statusText}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isConnected ? (
              <button
                onClick={startSession}
                className="px-6 py-3 bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-bold text-sm rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                <span>Start Live Voice Session</span>
              </button>
            ) : (
              <button
                onClick={stopSession}
                className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <MicOff className="w-4 h-4" />
                <span>End Live Session</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Transcript Stream */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Live Speech & Response Stream
          </h4>
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 h-80 overflow-y-auto space-y-3 scrollbar-thin">
            {transcripts.length > 0 ? (
              transcripts.map((t, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${t.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] font-bold text-slate-400 mb-0.5">
                    {t.sender === 'user' ? 'You (Microphone)' : 'Gemini Live AI'}
                  </span>
                  <div className={`p-3 rounded-2xl text-xs sm:text-sm max-w-lg leading-relaxed shadow-2xs ${
                    t.sender === 'user'
                      ? 'bg-emerald-800 text-white rounded-br-xs'
                      : 'bg-white text-slate-900 border border-slate-200 rounded-bl-xs'
                  }`}>
                    {t.text}
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
                <Volume2 className="w-8 h-8 text-slate-300 animate-pulse" />
                <p className="text-xs">
                  {isConnected
                    ? 'Listening... Speak into your microphone to start the live conversation.'
                    : 'Click "Start Live Voice Session" above and speak naturally.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

'use client';

import { useState, useRef } from 'react';

// Standard TTS voices (tts-1, tts-1-hd)
const STANDARD_VOICES = [
  { id: 'alloy', description: 'Neutral, balanced voice' },
  { id: 'echo', description: 'Warm, confident male voice' },
  { id: 'fable', description: 'Expressive, British accent' },
  { id: 'onyx', description: 'Deep, authoritative voice' },
  { id: 'nova', description: 'Warm, friendly female voice' },
  { id: 'shimmer', description: 'Clear, optimistic female voice' },
];

// GPT-4o-mini-tts voices (newer, more expressive)
const GPT4O_VOICES = [
  { id: 'alloy', description: 'Neutral and balanced' },
  { id: 'ash', description: 'Warm and engaging' },
  { id: 'ballad', description: 'Soft and melodic' },
  { id: 'coral', description: 'Clear and friendly' },
  { id: 'echo', description: 'Smooth and confident' },
  { id: 'fable', description: 'British, storytelling' },
  { id: 'onyx', description: 'Deep and resonant' },
  { id: 'nova', description: 'Energetic and warm' },
  { id: 'sage', description: 'Wise and calming' },
  { id: 'shimmer', description: 'Bright and clear' },
  { id: 'verse', description: 'Expressive and dynamic' },
];

const BIBLE_TEXT = `The Lord is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters. He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake. Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.`;

export default function Home() {
  const [selectedModel, setSelectedModel] = useState<'tts-1' | 'gpt-4o-mini-tts'>('tts-1');
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showBatch, setShowBatch] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const voices = selectedModel === 'tts-1' ? STANDARD_VOICES : GPT4O_VOICES;

  const playVoice = async (voiceId: string) => {
    setLoading(voiceId);
    setError(null);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voice: voiceId, model: selectedModel }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate audio');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">OpenAI Voice Explorer</h1>
        <p className="text-gray-400 text-center mb-8">
          Listen to different TTS voices reading Psalm 23
        </p>

        {/* Model Selection */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setSelectedModel('tts-1')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedModel === 'tts-1'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            TTS-1 (Standard)
          </button>
          <button
            onClick={() => setSelectedModel('gpt-4o-mini-tts')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedModel === 'gpt-4o-mini-tts'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            GPT-4o-mini-tts (Newer)
          </button>
        </div>

        {/* Sample Text Display */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
          <h2 className="text-lg font-semibold mb-2 text-blue-400">Sample Text - Psalm 23:1-4 (KJV)</h2>
          <p className="text-gray-300 leading-relaxed italic">{BIBLE_TEXT}</p>
        </div>

        {/* Voice Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {voices.map((voice) => (
            <button
              key={voice.id}
              onClick={() => playVoice(voice.id)}
              disabled={loading !== null}
              className={`p-4 rounded-lg border transition-all ${
                loading === voice.id
                  ? 'bg-blue-600 border-blue-500'
                  : 'bg-gray-800 border-gray-700 hover:border-blue-500 hover:bg-gray-750'
              } ${loading !== null && loading !== voice.id ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  {loading === voice.id ? (
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                    </svg>
                  )}
                </div>
                <div className="text-left">
                  <div className="font-semibold capitalize">{voice.id}</div>
                  <div className="text-sm text-gray-400">{voice.description}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Hidden Audio Element */}
        <audio ref={audioRef} className="hidden" />

        {/* Batch API Section Toggle */}
        <div className="border-t border-gray-700 pt-8">
          <button
            onClick={() => setShowBatch(!showBatch)}
            className="w-full flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-750 transition-colors"
          >
            <span className="text-xl font-semibold">Learn About Batch API</span>
            <svg
              className={`w-6 h-6 transition-transform ${showBatch ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showBatch && (
            <div className="mt-4 bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">OpenAI Batch API</h2>

              <div className="space-y-6 text-gray-300">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What is it?</h3>
                  <p>
                    The Batch API allows you to send groups of requests asynchronously, reducing costs by 50%
                    compared to synchronous APIs. Results are returned within 24 hours.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Key Benefits</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li><span className="text-green-400 font-medium">50% cost reduction</span> compared to synchronous API</li>
                    <li>Higher rate limits (separate from real-time requests)</li>
                    <li>Process large volumes without managing rate limits</li>
                    <li>Ideal for bulk operations, data processing, evaluations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">How it Works</h3>
                  <ol className="list-decimal list-inside space-y-2">
                    <li>Create a JSONL file with your requests</li>
                    <li>Upload the file to get a file_id</li>
                    <li>Create a batch job with the file_id</li>
                    <li>Poll for completion or use webhooks</li>
                    <li>Download results from the output file</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Example: Batch Request File (JSONL)</h3>
                  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm">
{`{"custom_id": "req-1", "method": "POST", "url": "/v1/chat/completions", "body": {"model": "gpt-4o-mini", "messages": [{"role": "user", "content": "Hello!"}]}}
{"custom_id": "req-2", "method": "POST", "url": "/v1/chat/completions", "body": {"model": "gpt-4o-mini", "messages": [{"role": "user", "content": "How are you?"}]}}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Example: Creating a Batch</h3>
                  <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-sm">
{`import OpenAI from 'openai';
const openai = new OpenAI();

// 1. Upload the batch file
const file = await openai.files.create({
  file: fs.createReadStream('batch_requests.jsonl'),
  purpose: 'batch',
});

// 2. Create the batch job
const batch = await openai.batches.create({
  input_file_id: file.id,
  endpoint: '/v1/chat/completions',
  completion_window: '24h',
});

// 3. Check status
const status = await openai.batches.retrieve(batch.id);
console.log(status.status); // 'validating', 'in_progress', 'completed'

// 4. Download results when complete
if (status.status === 'completed') {
  const results = await openai.files.content(status.output_file_id);
  console.log(await results.text());
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Supported Endpoints</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li><code className="bg-gray-900 px-2 py-1 rounded">/v1/chat/completions</code></li>
                    <li><code className="bg-gray-900 px-2 py-1 rounded">/v1/embeddings</code></li>
                    <li><code className="bg-gray-900 px-2 py-1 rounded">/v1/completions</code></li>
                  </ul>
                  <p className="mt-2 text-yellow-400 text-sm">
                    Note: TTS (audio generation) is NOT currently supported in the Batch API.
                  </p>
                </div>

                <div className="bg-blue-900/30 border border-blue-700 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-blue-400 mb-2">Use Cases</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Bulk content generation (emails, descriptions, summaries)</li>
                    <li>Dataset labeling and classification</li>
                    <li>Embedding generation for large document sets</li>
                    <li>Evaluation and testing of prompts at scale</li>
                    <li>Batch translations or transformations</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Built with Next.js and OpenAI TTS API</p>
        </footer>
      </div>
    </div>
  );
}

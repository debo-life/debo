"use client";

import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import {
  BookOpen,
  CheckCircle,
  Clock,
  Mic,
  MicOff,
  Pause,
  Play,
  Square,
  XCircle,
} from "lucide-react";

interface Recording {
  id: string;
  title: string;
  duration: string;
  date: string;
  status: "processing" | "ready" | "failed";
  transcript?: string;
  wordCount?: number;
}

const mockRecordings: Recording[] = [
  {
    id: "1",
    title: "Quick thought on user onboarding",
    duration: "1:23",
    date: "5 hours ago",
    status: "processing",
  },
  {
    id: "2",
    title: "Meeting notes - Client call",
    duration: "4:56",
    date: "Yesterday",
    status: "ready",
    transcript:
      "Client wants to see the dashboard redesign by end of month. They mentioned the current flow has too many steps...",
    wordCount: 289,
  },
  {
    id: "3",
    title: "API design discussion",
    duration: "8:12",
    date: "2 days ago",
    status: "ready",
    transcript:
      "We need to rethink the batch endpoint. Current implementation doesn't handle partial failures well...",
    wordCount: 456,
  },
  {
    id: "4",
    title: "Feature idea: Smart notifications",
    duration: "2:34",
    date: "3 days ago",
    status: "failed",
  },
];

type RecordingState = "idle" | "recording" | "paused";

export default function VoicePage() {
  const [recordingState, setRecordingState] = useState<RecordingState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [selectedRecording, setSelectedRecording] =
    useState<Recording | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (recordingState === "recording") {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [recordingState]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const startRecording = () => {
    setRecordingState("recording");
    setElapsed(0);
  };

  const pauseRecording = () => {
    setRecordingState("paused");
  };

  const resumeRecording = () => {
    setRecordingState("recording");
  };

  const stopRecording = () => {
    setRecordingState("idle");
    setElapsed(0);
    // In real app, process the recording
  };

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex flex-1 flex-col items-center justify-center overflow-hidden px-6">
        {selectedRecording ? (
          /* Transcript Viewer */
          <div className="w-full max-w-2xl">
            <button
              onClick={() => setSelectedRecording(null)}
              className="mb-4 text-sm text-text-muted hover:text-text-secondary"
            >
              Back to recordings
            </button>
            <h2 className="text-lg font-semibold text-text mb-2">
              {selectedRecording.title}
            </h2>
            <div className="flex items-center gap-3 text-xs text-text-muted mb-6">
              <span>{selectedRecording.duration}</span>
              <span>{selectedRecording.date}</span>
              {selectedRecording.wordCount && (
                <span>{selectedRecording.wordCount} words</span>
              )}
            </div>

            {selectedRecording.status === "ready" &&
            selectedRecording.transcript ? (
              <div className="rounded-xl border border-border bg-surface p-6">
                <h3 className="text-sm font-medium text-text mb-3">
                  Transcript
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-wrap">
                  {selectedRecording.transcript}
                </p>
              </div>
            ) : selectedRecording.status === "processing" ? (
              <div className="rounded-xl border border-border bg-surface p-6 text-center">
                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                <p className="text-sm text-text-secondary">
                  Processing your recording...
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  This usually takes a few minutes
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-surface p-6 text-center">
                <XCircle size={24} className="mx-auto mb-3 text-danger" />
                <p className="text-sm text-text-secondary">
                  Processing failed
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Please try recording again
                </p>
              </div>
            )}

            {/* Memory Receipt */}
            {selectedRecording.status === "ready" && (
              <div className="mt-6 rounded-xl border border-accent/20 bg-accent/5 p-4">
                <h3 className="text-sm font-medium text-accent mb-2">
                  Memory Receipt
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-semibold text-text">3</p>
                    <p className="text-xs text-text-muted">People</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-text">2</p>
                    <p className="text-xs text-text-muted">Tasks</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-text">1</p>
                    <p className="text-xs text-text-muted">Decisions</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Recording Interface */
          <>
            {/* Timer */}
            <div className="mb-8 text-center">
              <p className="text-6xl font-light tabular-nums text-text">
                {formatTime(elapsed)}
              </p>
              {recordingState === "recording" && (
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-danger" />
                  <span className="text-sm text-danger">Recording</span>
                </div>
              )}
              {recordingState === "paused" && (
                <p className="mt-2 text-sm text-warning">Paused</p>
              )}
            </div>

            {/* Record Button */}
            <div className="mb-12 flex items-center gap-4">
              {recordingState === "idle" ? (
                <button
                  onClick={startRecording}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-bg shadow-lg shadow-accent/20 transition-all hover:bg-accent-dim hover:shadow-accent/30 active:scale-95"
                >
                  <Mic size={32} />
                </button>
              ) : (
                <>
                  <button
                    onClick={
                      recordingState === "recording"
                        ? pauseRecording
                        : resumeRecording
                    }
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface text-text transition-all hover:bg-surface-hover active:scale-95"
                  >
                    {recordingState === "recording" ? (
                      <Pause size={24} />
                    ) : (
                      <Play size={24} />
                    )}
                  </button>
                  <button
                    onClick={stopRecording}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-danger text-white shadow-lg shadow-danger/20 transition-all hover:bg-red-600 active:scale-95"
                  >
                    <Square size={28} />
                  </button>
                </>
              )}
            </div>

            <p className="text-sm text-text-muted">
              {recordingState === "idle"
                ? "Tap to start recording"
                : "Tap stop when finished"}
            </p>
          </>
        )}
      </div>

      {/* Recordings List */}
      <div className="w-80 border-l border-border bg-surface">
        <div className="border-b border-border px-4 py-3">
          <h3 className="text-sm font-medium text-text">Recent Recordings</h3>
        </div>
        <div className="overflow-y-auto">
          {mockRecordings.map((recording) => (
            <button
              key={recording.id}
              onClick={() => setSelectedRecording(recording)}
              className={clsx(
                "flex w-full flex-col items-start gap-1 border-b border-border px-4 py-3 text-left transition-colors",
                selectedRecording?.id === recording.id
                  ? "bg-accent/5"
                  : "hover:bg-surface-hover"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-sm text-text truncate flex-1 mr-2">
                  {recording.title}
                </span>
                {recording.status === "processing" && (
                  <Clock size={12} className="shrink-0 text-warning" />
                )}
                {recording.status === "ready" && (
                  <CheckCircle size={12} className="shrink-0 text-accent" />
                )}
                {recording.status === "failed" && (
                  <XCircle size={12} className="shrink-0 text-danger" />
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <span>{recording.duration}</span>
                <span>{recording.date}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

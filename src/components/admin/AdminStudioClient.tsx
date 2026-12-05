'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Edit3,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  ExamCategory,
  ExamRecord,
  ExamSummary,
  TelcB1ExamContent,
} from '@/types/exam';
import { safeFetchJson } from '@/lib/safe-fetch';

const CATEGORY_LABELS: Record<ExamCategory, string> = {
  mock: 'Mock Test (Komplett)',
  lesen: 'Lesen (LV 1–3)',
  grammar: 'Grammar (SB 1–2)',
  listening: 'Listening (HV 1–3)',
};

interface AdminStudioClientProps {
  initialExams: ExamSummary[];
  templateContent: TelcB1ExamContent;
}

export function AdminStudioClient({
  initialExams,
  templateContent,
}: AdminStudioClientProps) {
  const [exams, setExams] = useState<ExamSummary[]>(initialExams);
  const [categoryFilter, setCategoryFilter] = useState<'all' | ExamCategory>(
    'mock'
  );
  const [selectedExam, setSelectedExam] = useState<ExamRecord | null>(null);
  const [editorTab, setEditorTab] = useState<
    'meta' | 'lv' | 'sb' | 'hv' | 'sa' | 'json'
  >('meta');
  const [jsonDraft, setJsonDraft] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const loadExam = async (id: string) => {
    setErrorMsg('');
    setStatusMsg('');
    const res = await safeFetchJson<{ exam?: ExamRecord }>(`/api/exams/${id}`);
    if (res.ok && res.data?.exam) {
      setSelectedExam(res.data.exam);
      setJsonDraft(JSON.stringify(res.data.exam.content, null, 2));
    } else {
      setErrorMsg(res.error ?? 'Prüfung konnte nicht geladen werden.');
    }
  };

  const handleCreateFromTemplate = async () => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    const targetCategory: ExamCategory =
      categoryFilter === 'all' ? 'mock' : categoryFilter;
    const res = await safeFetchJson<{ exam?: ExamRecord }>('/api/exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `telc Deutsch B1 · Neuer Test ${exams.length + 1}`,
        category: targetCategory,
        subtitle: 'Zertifikat Deutsch · Eigener Prüfungssatz',
        description:
          'Neu angelegter B1-Prüfungssatz auf Basis der offiziellen Struktur.',
        isPublished: false,
        content: templateContent,
      }),
    });
    if (!res.ok || !res.data?.exam) {
      setErrorMsg(res.error ?? 'Erstellen fehlgeschlagen.');
      setBusy(false);
      return;
    }
    const createdExam = res.data.exam;
    setExams((prev) => [
      ...prev,
      {
        id: createdExam.id,
        slug: createdExam.slug,
        category: createdExam.category,
        title: createdExam.title,
        level: createdExam.level,
        subtitle: createdExam.subtitle,
        description: createdExam.description,
        isPublished: createdExam.isPublished,
        createdAt: createdExam.createdAt,
        updatedAt: createdExam.updatedAt,
      },
    ]);
    setSelectedExam(createdExam);
    setJsonDraft(JSON.stringify(createdExam.content, null, 2));
    setStatusMsg('Neuer Modelltest aus Vorlage angelegt.');
    setBusy(false);
  };

  const handleClone = async (id: string) => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    const srcRes = await safeFetchJson<{ exam?: ExamRecord }>(
      `/api/exams/${id}`
    );
    if (!srcRes.ok || !srcRes.data?.exam) {
      setErrorMsg(srcRes.error ?? 'Prüfung konnte nicht dupliziert werden.');
      setBusy(false);
      return;
    }
    const srcExam = srcRes.data.exam;
    const createRes = await safeFetchJson<{ exam?: ExamRecord }>('/api/exams', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `${srcExam.title} (Kopie)`,
        category: srcExam.category,
        subtitle: srcExam.subtitle,
        description: srcExam.description,
        isPublished: false,
        content: srcExam.content,
      }),
    });
    if (createRes.ok && createRes.data?.exam) {
      const createdExam = createRes.data.exam;
      setExams((prev) => [
        ...prev,
        {
          id: createdExam.id,
          slug: createdExam.slug,
          category: createdExam.category,
          title: createdExam.title,
          level: createdExam.level,
          subtitle: createdExam.subtitle,
          description: createdExam.description,
          isPublished: createdExam.isPublished,
          createdAt: createdExam.createdAt,
          updatedAt: createdExam.updatedAt,
        },
      ]);
      setSelectedExam(createdExam);
      setJsonDraft(JSON.stringify(createdExam.content, null, 2));
      setStatusMsg('Prüfung erfolgreich dupliziert.');
    } else {
      setErrorMsg(createRes.error ?? 'Duplizieren fehlgeschlagen.');
    }
    setBusy(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Diesen Modelltest wirklich dauerhaft löschen?')) return;
    const res = await safeFetchJson(`/api/exams/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setExams((prev) => prev.filter((e) => e.id !== id));
      if (selectedExam?.id === id) setSelectedExam(null);
    } else {
      setErrorMsg(res.error ?? 'Löschen fehlgeschlagen.');
    }
  };

  const handleSaveSelected = async () => {
    if (!selectedExam) return;
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');

    let contentToSave = selectedExam.content;
    if (editorTab === 'json') {
      try {
        contentToSave = JSON.parse(jsonDraft) as TelcB1ExamContent;
      } catch {
        setErrorMsg('Ungültiges JSON-Format im Expertenmodus.');
        setBusy(false);
        return;
      }
    }

    const res = await safeFetchJson<{ exam?: ExamRecord }>(
      `/api/exams/${selectedExam.id}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: selectedExam.title,
          category: selectedExam.category,
          subtitle: selectedExam.subtitle,
          description: selectedExam.description,
          isPublished: selectedExam.isPublished,
          content: contentToSave,
        }),
      }
    );
    if (!res.ok || !res.data?.exam) {
      setErrorMsg(res.error ?? 'Speichern fehlgeschlagen.');
      setBusy(false);
      return;
    }
    const savedExam = res.data.exam;
    setSelectedExam(savedExam);
    setJsonDraft(JSON.stringify(savedExam.content, null, 2));
    setExams((prev) =>
      prev.map((e) =>
        e.id === savedExam.id
          ? {
              ...e,
              category: savedExam.category,
              title: savedExam.title,
              subtitle: savedExam.subtitle,
              description: savedExam.description,
              isPublished: savedExam.isPublished,
            }
          : e
      )
    );
    setStatusMsg('Änderungen gespeichert.');
    setBusy(false);
  };

  const handleAudioUpload = async (
    partKey: 'hv1' | 'hv2' | 'hv3',
    file: File | undefined
  ) => {
    if (!file || !selectedExam) return;
    setErrorMsg('');
    const form = new FormData();
    form.append('file', file);
    const res = await safeFetchJson<{ audioUrl?: string }>(
      '/api/admin/upload-audio',
      {
        method: 'POST',
        body: form,
      }
    );
    if (res.ok && res.data?.audioUrl) {
      const nextContent: TelcB1ExamContent = {
        ...selectedExam.content,
        [partKey]: {
          ...selectedExam.content[partKey],
          audioUrl: res.data.audioUrl,
        },
      };
      setSelectedExam({ ...selectedExam, content: nextContent });
      setJsonDraft(JSON.stringify(nextContent, null, 2));
      setStatusMsg(
        `Neue Audiodatei für ${partKey.toUpperCase()} hochgeladen (bitte noch speichern).`
      );
    } else {
      setErrorMsg(res.error ?? 'Upload fehlgeschlagen.');
    }
  };

  return (
    <div className="min-h-dvh bg-[#E3E5E9] text-slate-900">
      <header className="bg-gradient-to-b from-[#0A1F44] to-[#0D2754] px-4 py-2 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-[54px] w-[58px] shrink-0 flex-col justify-between bg-[#CE1329] p-1.5 shadow-sm">
              <div className="flex items-start pt-0.5">
                <span className="mr-0.5 mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
                <span className="text-[19px] font-extrabold leading-none tracking-tight text-white">
                  telc
                </span>
              </div>
              <div className="text-[5.5px] font-bold tracking-[0.09em] text-white/95 uppercase">
                LANGUAGE TESTS
              </div>
            </div>
            <div>
              <h1 className="text-base font-bold">
                Prüfungsstudio (Admin) · telc Deutsch B1
              </h1>
              <p className="text-xs text-slate-300">
                Modelltests anlegen, Texte &amp; Lösungen bearbeiten, Hörverstehen-Audio hochladen
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded border border-[#5EA1F6] bg-gradient-to-b from-[#2B82F6] to-[#1158C7] px-3 py-1.5 text-xs font-bold text-white hover:brightness-110"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurück auf die Startseite</span>
          </Link>
        </div>
      </header>
      <div className="bg-[#1B3B71] px-4 py-1.5 text-xs font-bold tracking-wide text-white sm:px-6">
        <div className="mx-auto max-w-7xl">PRÜFUNGSVERWALTUNG &amp; AUTORENWERKZEUG</div>
      </div>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[340px_1fr] sm:px-6">
        {/* Exam List Sidebar */}
        <aside className="space-y-3">
          <button
            type="button"
            disabled={busy}
            onClick={handleCreateFromTemplate}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#C8102E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#9E0B23] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Neuen B1-Modelltest anlegen</span>
          </button>

          <div className="flex flex-wrap gap-1.5">
            {(['mock', 'lesen', 'grammar', 'listening', 'all'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded px-2 py-1 text-[11px] font-bold transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#182230] text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'all' ? 'Alle' : cat}
                </button>
              )
            )}
          </div>

          <div className="space-y-2">
            {exams
              .filter(
                (ex) =>
                  categoryFilter === 'all' || ex.category === categoryFilter
              )
              .map((ex) => {
              const isSelected = selectedExam?.id === ex.id;
              return (
                <div
                  key={ex.id}
                  className={`rounded-md border bg-white p-3.5 shadow-xs ${
                    isSelected
                      ? 'border-[#C8102E] ring-1 ring-[#C8102E]'
                      : 'border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {ex.title}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            ex.isPublished
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {ex.isPublished ? 'Veröffentlicht' : 'Entwurf'}
                        </span>
                        <span className="inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-800">
                          {ex.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => loadExam(ex.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Bearbeiten</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleClone(ex.id)}
                      className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
                      title="Duplizieren"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ex.id)}
                      className="rounded border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                      title="Löschen"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Editor Area */}
        <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
          {!selectedExam ? (
            <div className="flex min-h-[360px] items-center justify-center text-sm text-slate-500">
              Wählen Sie links einen Modelltest zum Bearbeiten aus oder legen Sie einen neuen an.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedExam.title}
                </h2>
                <div className="flex items-center gap-3">
                  {statusMsg && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {statusMsg}
                    </span>
                  )}
                  {errorMsg && (
                    <span className="text-xs font-bold text-red-600">
                      {errorMsg}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSaveSelected}
                    className="inline-flex items-center gap-1.5 rounded bg-[#182230] px-4 py-2 text-xs font-bold text-white hover:bg-[#243246] disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Speichern</span>
                  </button>
                </div>
              </div>

              {/* Editor Tabs */}
              <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-2">
                {(
                  [
                    ['meta', 'Stammdaten'],
                    ['lv', 'Leseverstehen (1–3)'],
                    ['sb', 'Sprachbausteine (1–2)'],
                    ['hv', 'Hörverstehen & Audio'],
                    ['sa', 'Schriftlicher Ausdruck'],
                    ['json', 'JSON-Expertenmodus'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (key === 'json') {
                        setJsonDraft(
                          JSON.stringify(selectedExam.content, null, 2)
                        );
                      }
                      setEditorTab(key);
                    }}
                    className={`rounded px-3 py-1.5 text-xs font-bold ${
                      editorTab === key
                        ? 'bg-[#182230] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* TAB: Meta */}
              {editorTab === 'meta' && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Kategorie
                    </label>
                    <select
                      value={selectedExam.category}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          category: e.target.value as ExamCategory,
                        })
                      }
                      className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      {(Object.keys(CATEGORY_LABELS) as ExamCategory[]).map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {CATEGORY_LABELS[cat]}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Prüfungstitel
                    </label>
                    <input
                      type="text"
                      value={selectedExam.title}
                      onChange={(e) =>
                        setSelectedExam({ ...selectedExam, title: e.target.value })
                      }
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Untertitel
                    </label>
                    <input
                      type="text"
                      value={selectedExam.subtitle}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          subtitle: e.target.value,
                        })
                      }
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Beschreibung
                    </label>
                    <textarea
                      rows={3}
                      value={selectedExam.description}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          description: e.target.value,
                        })
                      }
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      checked={selectedExam.isPublished}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          isPublished: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#C8102E]"
                    />
                    <span>Für Teilnehmende auf dem Portal veröffentlichen</span>
                  </label>
                </div>
              )}

              {/* TAB: LV Quick Editor */}
              {editorTab === 'lv' && (
                <div className="space-y-4 text-sm">
                  <div className="rounded border border-slate-200 bg-slate-50 p-3">
                    <h3 className="mb-2 font-bold text-slate-900">
                      LV Teil 1 – Texte &amp; Lösungen (Aufgaben 1–5)
                    </h3>
                    <div className="space-y-3">
                      {selectedExam.content.lv1.items.map((item, idx) => (
                        <div
                          key={item.itemNumber}
                          className="rounded border border-slate-200 bg-white p-3"
                        >
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="font-bold">
                              Text {item.itemNumber}
                            </span>
                            <label className="flex items-center gap-1.5 text-xs font-bold">
                              Lösung (a–j):
                              <input
                                type="text"
                                maxLength={1}
                                value={item.correctOption}
                                onChange={(e) => {
                                  const nextItems = [
                                    ...selectedExam.content.lv1.items,
                                  ];
                                  nextItems[idx] = {
                                    ...item,
                                    correctOption: e.target.value.toLowerCase(),
                                  };
                                  setSelectedExam({
                                    ...selectedExam,
                                    content: {
                                      ...selectedExam.content,
                                      lv1: {
                                        ...selectedExam.content.lv1,
                                        items: nextItems,
                                      },
                                    },
                                  });
                                }}
                                className="w-12 rounded border border-slate-300 px-2 py-1 text-center font-mono uppercase"
                              />
                            </label>
                          </div>
                          <textarea
                            rows={2}
                            value={item.body}
                            onChange={(e) => {
                              const nextItems = [...selectedExam.content.lv1.items];
                              nextItems[idx] = { ...item, body: e.target.value };
                              setSelectedExam({
                                ...selectedExam,
                                content: {
                                  ...selectedExam.content,
                                  lv1: {
                                    ...selectedExam.content.lv1,
                                    items: nextItems,
                                  },
                                },
                              });
                            }}
                            className="w-full rounded border border-slate-300 p-2 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Hinweis: Alle Detailfelder von LV2 (Artikel) und LV3 (12 Anzeigen) lassen sich komfortabel direkt im Reiter „JSON-Expertenmodus“ bearbeiten.
                  </p>
                </div>
              )}

              {/* TAB: SB Quick Editor */}
              {editorTab === 'sb' && (
                <div className="space-y-4">
                  <div className="rounded border border-slate-200 bg-slate-50 p-4">
                    <h3 className="mb-2 text-sm font-bold text-slate-900">
                      Sprachbausteine Teil 1 – Lückentext-Absätze (`[[21]]`..`[[30]]`)
                    </h3>
                    <textarea
                      rows={8}
                      value={selectedExam.content.sb1.paragraphs.join('\n\n')}
                      onChange={(e) => {
                        const paras = e.target.value
                          .split(/\n\n+/)
                          .map((p) => p.trim())
                          .filter(Boolean);
                        setSelectedExam({
                          ...selectedExam,
                          content: {
                            ...selectedExam.content,
                            sb1: {
                              ...selectedExam.content.sb1,
                              paragraphs: paras,
                            },
                          },
                        });
                      }}
                      className="w-full rounded border border-slate-300 bg-white p-3 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* TAB: HV + Audio Upload */}
              {editorTab === 'hv' && (
                <div className="space-y-4">
                  {(['hv1', 'hv2', 'hv3'] as const).map((partKey, idx) => {
                    const part = selectedExam.content[partKey];
                    return (
                      <div
                        key={partKey}
                        className="rounded border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900">
                            Hörverstehen Teil {idx + 1} (Max. Wiedergaben im Prüfungsmodus: {part.maxPlaysStrict})
                          </h3>
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-100">
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Audio hochladen (MP3/M4A/WAV)</span>
                            <input
                              type="file"
                              accept="audio/*"
                              className="hidden"
                              onChange={(e) =>
                                handleAudioUpload(partKey, e.target.files?.[0])
                              }
                            />
                          </label>
                        </div>
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <span className="font-mono text-xs text-slate-600">
                            Aktuelle Datei: {part.audioUrl}
                          </span>
                          <audio controls src={part.audioUrl} className="h-8" />
                        </div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Transkript (für Ergebnisanzeige)
                        </label>
                        <textarea
                          rows={4}
                          value={part.transcript}
                          onChange={(e) =>
                            setSelectedExam({
                              ...selectedExam,
                              content: {
                                ...selectedExam.content,
                                [partKey]: { ...part, transcript: e.target.value },
                              },
                            })
                          }
                          className="w-full rounded border border-slate-300 bg-white p-2.5 text-xs"
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB: SA */}
              {editorTab === 'sa' && (
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Titel der Schreibaufgabe
                    </label>
                    <input
                      type="text"
                      value={selectedExam.content.sa.scenarioTitle}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          content: {
                            ...selectedExam.content,
                            sa: {
                              ...selectedExam.content.sa,
                              scenarioTitle: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Eingehende Nachricht / Ausgangstext
                    </label>
                    <textarea
                      rows={5}
                      value={selectedExam.content.sa.incomingMessage}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          content: {
                            ...selectedExam.content,
                            sa: {
                              ...selectedExam.content.sa,
                              incomingMessage: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full rounded border border-slate-300 p-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      4 Leitpunkte (eine Zeile pro Punkt)
                    </label>
                    <textarea
                      rows={4}
                      value={selectedExam.content.sa.leitpunkte.join('\n')}
                      onChange={(e) =>
                        setSelectedExam({
                          ...selectedExam,
                          content: {
                            ...selectedExam.content,
                            sa: {
                              ...selectedExam.content.sa,
                              leitpunkte: e.target.value
                                .split('\n')
                                .map((l) => l.trim())
                                .filter(Boolean),
                            },
                          },
                        })
                      }
                      className="w-full rounded border border-slate-300 p-3 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* TAB: JSON */}
              {editorTab === 'json' && (
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Vollständige B1-Prüfungsstruktur (JSON)
                  </label>
                  <textarea
                    rows={22}
                    value={jsonDraft}
                    onChange={(e) => setJsonDraft(e.target.value)}
                    spellCheck={false}
                    className="w-full rounded border border-slate-300 bg-slate-950 p-3 font-mono text-xs text-emerald-300"
                  />
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

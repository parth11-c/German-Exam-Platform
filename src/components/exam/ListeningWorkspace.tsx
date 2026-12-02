'use client';

import React from 'react';
import type { ExamMode, ExamPartId, TelcB1ExamContent } from '@/types/exam';

interface ListeningWorkspaceProps {
  content: TelcB1ExamContent;
  activePart: Extract<ExamPartId, 'hv1' | 'hv2' | 'hv3'>;
  activeItem: number;
  mode: ExamMode;
  answers: Record<string, string>;
  fontSizeScale: number;
  onSelectItem: (itemNumber: number) => void;
  onSelectAnswer: (itemNumber: number, option: 'R' | 'F') => void;
}

export function ListeningWorkspace({
  content,
  activePart,
  answers,
  fontSizeScale,
  onSelectItem,
  onSelectAnswer,
}: ListeningWorkspaceProps) {
  const partData = content[activePart];

  const textSize =
    fontSizeScale <= -1
      ? 'text-[12.5px]'
      : fontSizeScale === 0
        ? 'text-[13.5px]'
        : 'text-[15.5px]';

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto bg-[#E3E5E9] py-6">
      <div className="flex w-full flex-col items-center px-5 sm:px-8">
        {/* Centered Yellow Instruction Banner */}
        <div className="mb-5 w-full max-w-[740px] rounded-[8px] border border-[#C2BC73] bg-[#F7F5B4] px-4 py-2.5 text-[13.5px] font-semibold leading-[1.4] text-[#0F172A] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          {partData.instruction}
        </div>

        {/* Centered Richtig / Falsch Table */}
        <section
          aria-label="Aussagen Richtig oder Falsch"
          className="mb-6 w-full max-w-[740px] overflow-hidden border border-[#C0C6D0] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#0A1F44] bg-[#102B57] text-xs font-bold tracking-wide text-white uppercase">
                <th scope="col" className="w-10 border-r border-[#3E5883] px-2 py-2" />
                <th
                  scope="col"
                  className="w-20 border-r border-[#3E5883] px-2 py-2 text-center"
                >
                  RICHTIG
                </th>
                <th
                  scope="col"
                  className="w-20 border-r border-[#3E5883] px-2 py-2 text-center"
                >
                  FALSCH
                </th>
                <th scope="col" className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {partData.items.map((item, idx) => {
                const selected = answers[String(item.itemNumber)];

                return (
                  <tr
                    key={item.itemNumber}
                    onClick={() => onSelectItem(item.itemNumber)}
                    className="border-b border-[#B8BFC9] last:border-b-0 transition-colors hover:bg-[#B6BAF8]"
                  >
                    <td className="border-r border-[#B8BFC9] px-2 py-2.5 text-center text-xs font-bold text-slate-900">
                      {idx + 1}.
                    </td>
                    <td className="border-r border-[#B8BFC9] px-2 py-2.5 text-center">
                      <input
                        type="radio"
                        name={`hv-q-${item.itemNumber}`}
                        aria-label={`Aussage ${idx + 1}: Richtig`}
                        checked={selected === 'R'}
                        onChange={() => {
                          onSelectItem(item.itemNumber);
                          onSelectAnswer(item.itemNumber, 'R');
                        }}
                        className="h-4 w-4 cursor-pointer accent-[#1A6CD1]"
                      />
                    </td>
                    <td className="border-r border-[#B8BFC9] px-2 py-2.5 text-center">
                      <input
                        type="radio"
                        name={`hv-q-${item.itemNumber}`}
                        aria-label={`Aussage ${idx + 1}: Falsch`}
                        checked={selected === 'F'}
                        onChange={() => {
                          onSelectItem(item.itemNumber);
                          onSelectAnswer(item.itemNumber, 'F');
                        }}
                        className="h-4 w-4 cursor-pointer accent-[#1A6CD1]"
                      />
                    </td>
                    <td
                      className={`px-3 py-2.5 font-medium leading-snug text-[#111827] ${textSize}`}
                    >
                      {item.statement}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

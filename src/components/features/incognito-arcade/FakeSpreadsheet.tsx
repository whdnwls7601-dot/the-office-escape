"use client";

import { Button } from "@/components/ui/Button";

const SPREADSHEET_DATA = [
  ["", "Q1", "Q2", "Q3", "Q4", "FY Total", "YoY %", "Target"],
  ["Revenue", "2,847,392", "3,102,441", "2,956,108", "3,401,229", "12,307,170", "14.2%", "✓"],
  ["COGS", "1,124,500", "1,089,220", "1,156,800", "1,201,450", "4,571,970", "-2.1%", "✓"],
  ["Gross Margin", "61.2%", "64.9%", "60.8%", "64.7%", "62.8%", "+3.4pp", "✓"],
  ["OpEx", "892,100", "901,340", "878,920", "945,600", "3,617,960", "8.7%", "⚠"],
  ["EBITDA", "830,792", "1,111,881", "920,388", "1,254,179", "4,117,240", "22.1%", "✓"],
  ["Headcount", "142", "148", "151", "156", "156", "9.9%", "✓"],
  ["CAC", "$412", "$389", "$401", "$378", "$395", "-8.2%", "✓"],
  ["LTV/CAC", "4.2x", "4.5x", "4.3x", "4.8x", "4.5x", "+0.6x", "✓"],
  ["Churn", "2.1%", "1.9%", "2.0%", "1.8%", "1.9%", "-0.3pp", "✓"],
  ["NPS", "42", "45", "44", "48", "48", "+6", "✓"],
  ["Pipeline", "$4.2M", "$5.1M", "$4.8M", "$6.3M", "$6.3M", "18.4%", "✓"],
  ["Win Rate", "28%", "31%", "29%", "33%", "33%", "+5pp", "✓"],
  ["ARR", "$8.4M", "$9.1M", "$9.6M", "$10.2M", "$10.2M", "21.4%", "✓"],
  ["Burn Rate", "$210K", "$198K", "$185K", "$172K", "$172K", "-18%", "✓"],
  ["Runway", "18 mo", "20 mo", "22 mo", "24 mo", "24 mo", "+6 mo", "✓"],
];

const COLUMN_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

interface FakeSpreadsheetProps {
  onClose: () => void;
}

export function FakeSpreadsheet({ onClose }: FakeSpreadsheetProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#f8f9fa] text-[#202124]">
      <div className="flex h-12 items-center gap-4 border-b border-[#dadce0] bg-white px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-[#0f9d58] text-sm font-bold text-white">
            S
          </div>
          <div>
            <p className="text-sm font-medium leading-tight">
              FY2026_Financial_Model_v4.2.xlsx
            </p>
            <p className="text-[10px] text-[#5f6368]">
              Last edited by you · Just now
            </p>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded border border-[#dadce0] px-2 py-1 text-xs sm:flex">
            <span className="text-[#5f6368]">fx</span>
            <span>=SUM(E2:E15)</span>
          </div>
          <Button
            variant="secondary"
            onClick={onClose}
            className="!border-[#dadce0] !bg-white !text-[#202124] hover:!bg-[#f1f3f4]"
          >
            ← Back to work
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-[#dadce0] bg-[#f8f9fa] px-3 py-1.5">
        {["File", "Edit", "View", "Insert", "Format", "Data", "Tools", "Help"].map(
          (menu) => (
            <span
              key={menu}
              className="cursor-default rounded px-2 py-1 text-xs hover:bg-[#e8eaed]"
            >
              {menu}
            </span>
          ),
        )}
      </div>

      <div className="flex items-center gap-2 border-b border-[#dadce0] bg-white px-3 py-2">
        {["B", "I", "U", "A", "≡", "%", "$", "Σ"].map((tool) => (
          <span
            key={tool}
            className="flex h-7 w-7 cursor-default items-center justify-center rounded text-xs hover:bg-[#f1f3f4]"
          >
            {tool}
          </span>
        ))}
        <div className="mx-2 h-5 w-px bg-[#dadce0]" />
        <span className="text-xs text-[#5f6368]">Calibri 10</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex w-12 flex-col border-r border-[#dadce0] bg-[#f8f9fa]">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="flex h-7 items-center justify-center border-b border-[#e8eaed] text-[10px] text-[#5f6368]"
            >
              {i + 1}
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full min-w-[900px] border-collapse text-xs">
            <thead>
              <tr className="bg-[#f8f9fa]">
                <th className="sticky top-0 z-10 w-10 border border-[#dadce0] bg-[#f8f9fa] p-0" />
                {COLUMN_LETTERS.map((letter) => (
                  <th
                    key={letter}
                    className="sticky top-0 z-10 border border-[#dadce0] bg-[#f8f9fa] px-3 py-1.5 text-center font-normal text-[#5f6368]"
                  >
                    {letter}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SPREADSHEET_DATA.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex === 0 ? "bg-[#e8f0fe]" : ""}>
                  {row.map((cell, colIndex) => (
                    <td
                      key={colIndex}
                      className={`border border-[#dadce0] px-3 py-1.5 whitespace-nowrap ${
                        rowIndex === 0
                          ? "font-semibold text-[#1a73e8]"
                          : colIndex === 0
                            ? "font-medium text-[#202124] bg-[#f8f9fa]"
                            : colIndex >= 6
                              ? cell === "✓"
                                ? "text-[#0f9d58] text-center"
                                : cell === "⚠"
                                  ? "text-[#f9ab00] text-center"
                                  : "text-right font-mono"
                              : "text-right font-mono"
                      } ${rowIndex === 5 && colIndex >= 1 ? "bg-[#e6f4ea]" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
              {Array.from({ length: 6 }, (_, i) => (
                <tr key={`empty-${i}`}>
                  {Array.from({ length: 8 }, (_, j) => (
                    <td
                      key={j}
                      className="border border-[#dadce0] px-3 py-1.5"
                    >
                      {j === 0 && i === 0 ? "Notes" : ""}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex h-8 items-center justify-between border-t border-[#dadce0] bg-[#f8f9fa] px-4 text-[10px] text-[#5f6368]">
        <div className="flex gap-4">
          <span className="font-medium text-[#1a73e8]">P&L Summary</span>
          <span>Headcount Plan</span>
          <span>Cohort Analysis</span>
          <span>Board Deck</span>
        </div>
        <span>Ready · Calculated</span>
      </div>
    </div>
  );
}

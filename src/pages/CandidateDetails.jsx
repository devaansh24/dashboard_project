import { Download } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import CandidateSummaryCard from '../components/candidate/CandidateSummaryCard';
import JourneyTimeline from '../components/candidate/JourneyTimeline';
import ProgressCard from '../components/candidate/ProgressCard';
import {
  CALIBRATION_DATA,
  MODULE1_LEARN,
  MODULE1_MOCK,
  MODULE2_LEARN,
} from '../constants/mockData';

export default function CandidateDetails() {
  return (
    <AppLayout>
      <div className="p-4 lg:p-6 xl:p-8 space-y-4 lg:space-y-6 max-w-[1400px]">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[20px] md:text-[24px] font-bold text-[#111827]">Candidate Details</h1>
          <button className="flex items-center gap-2 bg-white border border-[#0f766e] text-[#0f766e] hover:bg-[#eaf8f4] px-4 py-2 md:px-5 md:py-2.5 rounded-lg text-[13px] md:text-[14px] font-semibold transition-colors">
            <Download size={16} />
            Download Report
          </button>
        </div>

        {/* Candidate Summary */}
        <CandidateSummaryCard variant="default" />

        {/* Journey timeline */}
        <JourneyTimeline />

        {/* Overall Progress Flow heading */}
        <div>
          <h3 className="text-sm font-semibold text-gray-800 mb-1">Overall Progress Flow</h3>
        </div>

        {/* Progress cards - Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
          {/* Calibration - inline card with score */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-sm font-semibold text-gray-800">{CALIBRATION_DATA.title}</h4>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border bg-[#e8f7f5] text-[#1a9e8f] border-[#b2e8e2] shrink-0 ml-2">Completed</span>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-[#64748b]">Overall Score</span>
                <span className="text-xl font-bold text-gray-800">{CALIBRATION_DATA.score}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#1a9e8f] rounded-full" style={{ width: `${CALIBRATION_DATA.score}%` }} />
              </div>
            </div>
            <p className="text-[10px] text-[#64748b] uppercase tracking-wide mb-2 font-medium">Skill Gaps</p>
            <div className="space-y-2">
              {CALIBRATION_DATA.skillGaps.map((sg) => (
                <div key={sg.skill} className="flex items-center gap-2">
                  <span className="w-24 md:w-28 text-xs text-gray-600 shrink-0">{sg.skill}</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#1a9e8f] rounded-full" style={{ width: `${sg.pct}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 w-7 text-right">{sg.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <ProgressCard
            title={MODULE1_LEARN.title}
            subtitle={MODULE1_LEARN.sessions}
            status="completed"
            skillsCovered={MODULE1_LEARN.skillsCovered}
            showVideo
          />

          <ProgressCard
            title={MODULE1_MOCK.title}
            status="below"
            belowThreshold={true}
            skillGaps={MODULE1_MOCK.skillGaps}
            showVideo
          />
        </div>

        {/* Progress cards - Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
          <ProgressCard
            title={MODULE2_LEARN.title}
            subtitle={MODULE2_LEARN.sessions}
            status="inprogress"
            skillsCovered={MODULE2_LEARN.skillsCovered}
            showVideo
            progressPct={25}
          />
          <ProgressCard
            title="Module 2 - Mock Test"
            subtitle="Unlocks After Module 2 Completion"
            locked
          />
          <ProgressCard
            title="Main Mock Test"
            subtitle="Kit Module Must Be Completed To Unlock"
            locked
          />
        </div>
      </div>
    </AppLayout>
  );
}

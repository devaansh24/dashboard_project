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

export default function Deployments() {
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
        <CandidateSummaryCard variant="detailed" />

        {/* Journey timeline */}
        <JourneyTimeline />

        {/* Overall Progress Flow heading */}
        <div>
          <h3 className="text-[18px] md:text-[20px] font-bold text-gray-900 mb-2 mt-2 md:mt-4">Overall Progress Flow</h3>
        </div>

        {/* Progress cards - Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
          <ProgressCard
            title="Callibration Mock Test"
            status="completed"
            skillGaps={CALIBRATION_DATA.skillGaps}
            score={CALIBRATION_DATA.score}
          />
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
            score={62}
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
            subtitle="All Modules Must Be Completed To Unlock"
            locked
          />
        </div>
      </div>
    </AppLayout>
  );
}

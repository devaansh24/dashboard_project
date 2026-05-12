import AppLayout from '../components/layout/AppLayout';
import StatsCards from '../components/dashboard/StatsCards';
import SkillGapIntelligence from '../components/dashboard/SkillGapIntelligence';
import PerformanceOverview from '../components/dashboard/PerformanceOverview';
import EngagementTrend from '../components/dashboard/EngagementTrend';
import WeeklyHeatmap from '../components/dashboard/WeeklyHeatmap';
import CourseCompletionFunnel from '../components/dashboard/CourseCompletionFunnel';
import ModuleDropOff from '../components/dashboard/ModuleDropOff';
import SkillDistribution from '../components/dashboard/SkillDistribution';

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="p-3 lg:p-5 xl:p-6 space-y-[10px] w-full max-w-[1440px]">
        {/* Stats Row */}
        <StatsCards />

        {/* Middle Row: Skill Gap (3/4) + Performance (1/4) */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-[10px]">
          <div className="xl:col-span-3">
            <SkillGapIntelligence />
          </div>
          <div className="xl:col-span-1">
            <PerformanceOverview />
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-[10px]">
          <EngagementTrend />
          <WeeklyHeatmap />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[10px]">
          <CourseCompletionFunnel />
          <ModuleDropOff />
          <SkillDistribution />
        </div>
      </div>
    </AppLayout>
  );
}

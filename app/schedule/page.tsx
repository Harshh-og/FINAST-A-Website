import { ScheduleBoard } from "@/components/ScheduleBoard";
import { PageHero } from "@/components/PageHero";
import { pageCopy } from "@/lib/data";

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Schedule"
        title={pageCopy.schedule.title}
        description={pageCopy.schedule.description}
      />
      <div className="section-space">
        <ScheduleBoard />
      </div>
    </>
  );
}

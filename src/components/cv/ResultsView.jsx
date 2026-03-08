import { useNavigate } from "react-router-dom";
import { parseAnalysis, formatDate } from "../../utils/helpers";
import CandidateCard from "./CandidateCard";
import SkillsCard from "./SkillsCard";
import ExperienceCard from "./ExperienceCard";
import EducationCard from "./EducationCard";
import SummaryCard from "./SummaryCard";
import RawResponse from "./RawResponse";
import { Download, Plus, FileText, Calendar } from "lucide-react";

export default function ResultsView({ data }) {
  const navigate = useNavigate();

  const analysis = parseAnalysis(data?.analysis_result);

  const handleDownload = () => {
    const content = JSON.stringify(data, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cv-analysis-${data?.job_id || "report"}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!analysis) {
    return (
      <div className="results">
        <div className="results__container">
          <div className="result-card">
            <p className="summary-text">No analysis data available.</p>
          </div>
        </div>
      </div>
    );
  }

  // Try to extract known fields flexibly
  const candidate =
    analysis.candidate_info ||
    analysis.candidate ||
    analysis.personal_info ||
    analysis.contact_info ||
    analysis.personal_information ||
    null;

  const skills =
    analysis.skills || analysis.technical_skills || analysis.skill_set || null;

  const experience =
    analysis.experience ||
    analysis.work_experience ||
    analysis.professional_experience ||
    analysis.employment_history ||
    null;

  const education =
    analysis.education ||
    analysis.academic_background ||
    analysis.qualifications ||
    null;

  const summary =
    analysis.summary ||
    analysis.overall_summary ||
    analysis.profile_summary ||
    analysis.overview ||
    null;

  const recommendations =
    analysis.recommendations ||
    analysis.suggestions ||
    analysis.improvements ||
    analysis.feedback ||
    null;

  const score =
    analysis.score || analysis.overall_score || analysis.rating || null;

  return (
    <section className="results">
      <div className="results__container">
        {/* Header */}
        <div className="results__header">
          <div>
            <h2 className="section-title" style={{ textAlign: "left" }}>
              Analysis Complete
            </h2>
            <div className="results__meta">
              {data?.filename && (
                <span className="results__meta-item">
                  <FileText size={14} />
                  {data.filename}
                </span>
              )}
              {data?.created_at && (
                <span className="results__meta-item">
                  <Calendar size={14} />
                  {formatDate(data.created_at)}
                </span>
              )}
            </div>
          </div>
          <div className="results__actions">
            <button className="btn btn--outline" onClick={handleDownload}>
              <Download size={18} />
              Download Report
            </button>
            <button
              className="btn btn--primary"
              onClick={() => navigate("/dashboard")}
            >
              <Plus size={18} />
              New Upload
            </button>
          </div>
        </div>

        {/* Candidate Info */}
        <CandidateCard data={candidate} />

        {/* Grid of Cards */}
        <div className="results__grid">
          <SkillsCard data={skills} />
          <ExperienceCard data={experience} />
          <EducationCard data={education} />
          <SummaryCard
            summary={summary}
            recommendations={recommendations}
            score={score}
          />
        </div>

        {/* Raw JSON */}
        <RawResponse data={analysis} />
      </div>
    </section>
  );
}

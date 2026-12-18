'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Globe2,
  Mail,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'

type PortalTab = 'hire' | 'candidate'

export function ContactPortal() {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<PortalTab>('hire')

  // Hire Talent Form State
  const [engagementModel, setEngagementModel] = useState('Contract Staffing')
  const [domain, setDomain] = useState('IT & Technology')
  const [location, setLocation] = useState('USA')
  const [urgency, setUrgency] = useState('Immediate (< 7 Days)')
  const [workEmail, setWorkEmail] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [hireSubmitted, setHireSubmitted] = useState(false)
  const [requisitionId, setRequisitionId] = useState('')

  // Submit Resume Form State
  const [candidateName, setCandidateName] = useState('')
  const [candidateEmail, setCandidateEmail] = useState('')
  const [candidateDomain, setCandidateDomain] = useState('Cloud & DevOps')
  const [candidateLocation, setCandidateLocation] = useState('USA')
  const [experience, setExperience] = useState('5–8 Years')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [resumeFileName, setResumeFileName] = useState('')
  const [candidateSummary, setCandidateSummary] = useState('')
  const [candidateSubmitted, setCandidateSubmitted] = useState(false)

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    const domainParam = searchParams.get('domain')
    const modelParam = searchParams.get('model')
    const locationParam = searchParams.get('location')

    if (tabParam === 'candidate') setActiveTab('candidate')
    if (tabParam === 'hire') setActiveTab('hire')
    if (domainParam) setDomain(domainParam)
    if (modelParam) setEngagementModel(modelParam)
    if (locationParam) setLocation(locationParam)
  }, [searchParams])

  function handleHireSubmit(e: React.FormEvent) {
    e.preventDefault()
    const refCode = `ELV-${Math.floor(100000 + Math.random() * 900000)}`
    setRequisitionId(refCode)
    setHireSubmitted(true)
  }

  function handleCandidateSubmit(e: React.FormEvent) {
    e.preventDefault()
    setCandidateSubmitted(true)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left Sidebar Info */}
      <div className="lg:col-span-4 space-y-8">
        <div className="bg-[#091526] text-white p-8 border border-[#D4AF37]/30 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Enterprise Desk
            </span>
            <h2 className="font-heading text-2xl font-bold text-white mt-2">
              Direct Talent &amp; Partner Support
            </h2>
          </div>

          <p className="text-[16px] leading-[1.7] text-slate-300">
            Requisitions submitted here are routed directly to our US &amp; India delivery
            directors for immediate calibration.
          </p>

          <div className="space-y-4 pt-2 border-t border-white/10">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  Direct Email
                </div>
                <a
                  href="mailto:contact@elvarqon.com"
                  className="text-[15px] font-semibold text-white hover:text-[#D4AF37] transition-colors"
                >
                  contact@elvarqon.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  United States
                </div>
                <div className="text-[15px] text-slate-200">
                  W2, C2C, 1099 &amp; Executive Search Operations
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  India Delivery Hub
                </div>
                <div className="text-[15px] text-slate-200">
                  24/7 Technical Vetting &amp; RPO Center
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
          <div className="flex items-center gap-2.5 font-heading font-bold text-[#091526] text-base">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
            48-Hour Shortlist SLA
          </div>
          <p className="text-[15px] leading-[1.65] text-slate-600 mb-0">
            For active US and India requisitions, expect a kickoff confirmation within 2
            business hours and your first vetted shortlist within 48 hours.
          </p>
        </div>
      </div>

      {/* Right Interactive Two-Tab Enterprise Portal */}
      <div className="lg:col-span-8 bg-white border border-slate-200 shadow-xl">
        {/* Tabs Header */}
        <div className="grid grid-cols-2 border-b border-slate-200 bg-[#F8FAFC]" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'hire'}
            onClick={() => setActiveTab('hire')}
            className={`flex items-center justify-center gap-2.5 py-5 px-4 font-heading font-bold text-[15px] transition-all cursor-pointer border-b-2 ${
              activeTab === 'hire'
                ? 'bg-white text-[#091526] border-[#D4AF37]'
                : 'text-slate-600 border-transparent hover:text-[#091526]'
            }`}
          >
            <Briefcase className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Hire Talent (For Employers)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'candidate'}
            onClick={() => setActiveTab('candidate')}
            className={`flex items-center justify-center gap-2.5 py-5 px-4 font-heading font-bold text-[15px] transition-all cursor-pointer border-b-2 ${
              activeTab === 'candidate'
                ? 'bg-white text-[#091526] border-[#D4AF37]'
                : 'text-slate-600 border-transparent hover:text-[#091526]'
            }`}
          >
            <UserCheck className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Submit Resume (For Candidates)</span>
          </button>
        </div>

        <div className="p-8 sm:p-10">
          {/* TAB 1: HIRE TALENT */}
          {activeTab === 'hire' && (
            <div>
              {hireSubmitted ? (
                <div
                  role="status"
                  className="p-8 bg-[#F8FAFC] border border-[#D4AF37] space-y-5"
                >
                  <div className="w-12 h-12 bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89225]">
                      Requisition Confirmed &middot; Ref #{requisitionId}
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#091526] mt-1">
                      Your Talent Request Has Been Logged
                    </h3>
                  </div>
                  <p className="text-[17px] leading-[1.7] text-slate-700">
                    Thank you. Our delivery team has received your{' '}
                    <strong className="text-[#091526]">{engagementModel}</strong> requisition
                    for <strong className="text-[#091526]">{domain}</strong> ({location}). A
                    senior account director will reach out to{' '}
                    <strong className="text-[#091526]">{workEmail}</strong> within 2 business
                    hours to finalize calibration.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setHireSubmitted(false)
                      setJobDescription('')
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#091526] hover:bg-[#0F2342] text-white font-heading font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Submit Another Requisition
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHireSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#091526]">
                      Enterprise Talent Requisition
                    </h3>
                    <p className="text-[16px] text-slate-600 mt-1">
                      Specify your engagement model, domain, and timeline to initiate a
                      targeted search.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Engagement Model *
                      </span>
                      <select
                        value={engagementModel}
                        onChange={(e) => setEngagementModel(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>Contract Staffing</option>
                        <option>Contract-to-Hire</option>
                        <option>Direct Placement</option>
                        <option>RPO</option>
                        <option>US W2 / C2C / 1099</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">Domain *</span>
                      <select
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>IT &amp; Technology</option>
                        <option>Cloud &amp; DevOps</option>
                        <option>Full-Stack Engineering</option>
                        <option>AI &amp; Data Science</option>
                        <option>ERP &amp; SAP</option>
                        <option>Cybersecurity</option>
                        <option>Non-IT &amp; Corporate</option>
                        <option>Finance &amp; Accounting</option>
                        <option>Healthcare &amp; Life Sciences</option>
                        <option>Supply Chain &amp; Operations</option>
                        <option>HR &amp; People Ops</option>
                        <option>Executive Search</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Target Location *
                      </span>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="USA">USA</option>
                        <option value="India">India</option>
                        <option value="USA & India">USA &amp; India (Global)</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">Urgency *</span>
                      <select
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>Immediate (&lt; 7 Days)</option>
                        <option>Within 2–4 Weeks</option>
                        <option>Quarterly / Pipeline Planning</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Work Email *
                      </span>
                      <input
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="director@enterprise.com"
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Company Name
                      </span>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Global Corp"
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-[#091526]">
                      Job Description / Role Requirements *
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Share key skills, experience level, work authorization or shift preferences, and target bill rate / compensation band..."
                      className="w-full p-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37] resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors cursor-pointer"
                  >
                    Submit Talent Requisition
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SUBMIT RESUME */}
          {activeTab === 'candidate' && (
            <div>
              {candidateSubmitted ? (
                <div
                  role="status"
                  className="p-8 bg-[#F8FAFC] border border-[#D4AF37] space-y-5"
                >
                  <div className="w-12 h-12 bg-[#091526] text-[#D4AF37] flex items-center justify-center border border-[#D4AF37]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89225]">
                      Profile Received
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#091526] mt-1">
                      Thank You, {candidateName || 'Candidate'}
                    </h3>
                  </div>
                  <p className="text-[17px] leading-[1.7] text-slate-700">
                    Your profile for <strong className="text-[#091526]">{candidateDomain}</strong>{' '}
                    ({candidateLocation}) has been added to our active talent network. Our
                    specialist recruiters will contact you at{' '}
                    <strong className="text-[#091526]">{candidateEmail}</strong> when aligned
                    enterprise roles open.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCandidateSubmitted(false)
                      setCandidateSummary('')
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#091526] hover:bg-[#0F2342] text-white font-heading font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Update or Submit Another Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCandidateSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#091526]">
                      Candidate Talent Network Registration
                    </h3>
                    <p className="text-[16px] text-slate-600 mt-1">
                      Join our vetted talent bench for US and India enterprise opportunities.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        placeholder="jane.doe@email.com"
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Primary Domain *
                      </span>
                      <select
                        value={candidateDomain}
                        onChange={(e) => setCandidateDomain(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>Cloud &amp; DevOps</option>
                        <option>Full-Stack Engineering</option>
                        <option>AI &amp; Data Science</option>
                        <option>ERP &amp; SAP</option>
                        <option>Cybersecurity</option>
                        <option>Finance &amp; Accounting</option>
                        <option>Healthcare &amp; Life Sciences</option>
                        <option>Supply Chain &amp; Operations</option>
                        <option>HR &amp; Executive Leadership</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Preferred Location *
                      </span>
                      <select
                        value={candidateLocation}
                        onChange={(e) => setCandidateLocation(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="USA">USA</option>
                        <option value="India">India</option>
                        <option value="Remote / Either">Remote / Either</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        Years of Experience *
                      </span>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        required
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>2–4 Years</option>
                        <option>5–8 Years</option>
                        <option>8–12 Years</option>
                        <option>12+ Years (Principal / Executive)</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#091526]">
                        LinkedIn or Portfolio URL
                      </span>
                      <input
                        type="url"
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/yourprofile"
                        className="w-full h-12 px-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-[#091526]">
                      Attach Resume (PDF / DOCX)
                    </span>
                    <div className="flex items-center gap-3 p-3.5 border border-dashed border-slate-300 bg-[#F8FAFC]">
                      <FileText className="w-5 h-5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) =>
                          setResumeFileName(e.target.files?.[0]?.name ?? '')
                        }
                        className="text-sm text-slate-600 file:mr-4 file:py-1.5 file:px-3 file:border-0 file:bg-[#091526] file:text-white file:text-xs file:font-semibold hover:file:bg-[#0F2342] cursor-pointer"
                      />
                      {resumeFileName && (
                        <span className="text-xs font-medium text-[#091526] truncate">
                          {resumeFileName}
                        </span>
                      )}
                    </div>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-sm font-semibold text-[#091526]">
                      Executive Summary / Key Skills *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={candidateSummary}
                      onChange={(e) => setCandidateSummary(e.target.value)}
                      placeholder="Highlight your core tech stack or corporate domain, certifications, visa/work authorization status, and notice period..."
                      className="w-full p-3.5 border border-slate-300 bg-white text-[15px] text-[#091526] placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37] resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#D4AF37] hover:bg-[#B89225] text-[#091526] font-heading font-bold text-[15px] transition-colors cursor-pointer"
                  >
                    Submit Candidate Profile
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

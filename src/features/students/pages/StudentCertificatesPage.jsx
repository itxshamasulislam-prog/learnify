
import { useEffect, useState } from 'react'

import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import studentService from '../services/studentService'

import CertificateCard from '../components/CertificateCard'

function StudentCertificatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [studentCertificates, setStudentCertificates] = useState([])

  useEffect(() => {
    let isMounted = true

    studentService
      .getCertificates()
      .then((certificates) => {
        if (isMounted) setStudentCertificates(certificates)
      })

    return () => {
      isMounted = false
    }
  }, [])

  const filteredCertificates = studentCertificates.filter((certificate) => {
    const searchValue = searchQuery.toLowerCase()

    return (
      certificate.courseTitle.toLowerCase().includes(searchValue) ||
      certificate.instructor.toLowerCase().includes(searchValue) ||
      certificate.certificateId.toLowerCase().includes(searchValue) ||
      certificate.category.toLowerCase().includes(searchValue)
    )
  })

  const handleViewCertificate = (certificate) => {
    setSelectedCertificate(certificate)
  }

  const handleDownloadCertificate = (certificate) => {
    setSelectedCertificate(certificate)

    // Wait for the preview to render before opening the print dialog.
    setTimeout(() => {
      window.print()
    }, 300)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2 text-brand-600">
            <Award size={19} />

            <span className="text-sm font-semibold">
              Your achievements
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
            My Certificates
          </h1>

          <p className="mt-2 text-sm text-body">
            Celebrate your learning achievements and showcase your skills.
          </p>
        </div>

        <Link
          to="/student/courses"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <GraduationCap size={18} />
          My Learning
        </Link>

      </section>

      {/* Certificate Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <div className="rounded-xl border border-border bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Award size={22} />
            </div>

            <CheckCircle2 size={19} className="text-emerald-500" />
          </div>

          <p className="mt-5 text-2xl font-bold text-heading">
            {studentCertificates.length}
          </p>

          <p className="mt-1 text-sm font-semibold text-heading">
            Certificates Earned
          </p>

          <p className="mt-1 text-xs text-muted">
            Your completed courses
          </p>
        </div>

        <div className="rounded-xl border border-border bg-white p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <ShieldCheck size={22} />
          </div>

          <p className="mt-5 text-2xl font-bold text-heading">
            {studentCertificates.length}
          </p>

          <p className="mt-1 text-sm font-semibold text-heading">
            Issued Certificates
          </p>

          <p className="mt-1 text-xs text-muted">
            Certificates in your collection
          </p>
        </div>

        <div className="rounded-xl border border-border bg-white p-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <GraduationCap size={22} />
          </div>

          <p className="mt-5 text-2xl font-bold text-heading">
            {new Set(studentCertificates.map((certificate) => certificate.category)).size}
          </p>

          <p className="mt-1 text-sm font-semibold text-heading">
            Learning Categories
          </p>

          <p className="mt-1 text-xs text-muted">
            Areas where you've achieved certificates
          </p>
        </div>

      </section>

      {/* Search */}
      <section>
        <div className="relative max-w-md">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search certificates..."
            className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-heading outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />

        </div>
      </section>

      {/* Certificates */}
      {filteredCertificates.length > 0 ? (

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-heading">
              Your Achievements
            </h2>

            <p className="mt-1 text-sm text-body">
              {filteredCertificates.length} certificates found.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {filteredCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onView={handleViewCertificate}
                onDownload={handleDownloadCertificate}
              />
            ))}

          </div>
        </section>

      ) : (

        <section className="rounded-xl border border-border bg-white px-5 py-16 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Award size={36} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-heading">
            {studentCertificates.length === 0
              ? 'No certificates yet'
              : 'No matching certificates found'}
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-body">
            {studentCertificates.length === 0
              ? 'Complete your courses and earn certificates to showcase your learning achievements.'
              : 'Try searching with another course name, instructor or certificate ID.'}
          </p>

          <Link
            to="/student/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <GraduationCap size={17} />
            Explore My Learning
          </Link>

        </section>

      )}

      {/* Certificate Preview Modal */}
      {selectedCertificate && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
          onClick={() => setSelectedCertificate(null)}
        >

          <div
            className="my-auto w-full max-w-3xl rounded-xl bg-white p-5 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between gap-3 print:hidden">

              <div>
                <h2 className="text-xl font-bold text-heading">
                  Certificate Preview
                </h2>

                <p className="mt-1 text-xs text-muted">
                  Review your certificate details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-body transition hover:bg-slate-50"
              >
                <X size={19} />
              </button>

            </div>

            {/* Certificate Design */}
            <div
              id="certificate-print-area"
              className="relative border-4 border-double border-amber-400 bg-white p-5 text-center sm:p-10"
            >

              <div className="border border-amber-200 p-5 sm:p-8">

                <div className="flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                    <Award size={32} />
                  </div>
                </div>

                <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-brand-600">
                  Learnify
                </p>

                <h2 className="mt-5 font-serif text-3xl font-bold uppercase tracking-wider text-slate-800 sm:text-4xl">
                  Certificate
                </h2>

                <p className="mt-2 text-xs font-semibold tracking-[0.3em] text-slate-500">
                  OF COMPLETION
                </p>

                <p className="mt-8 text-sm text-slate-600">
                  This certificate is proudly presented to
                </p>

                <h3 className="mt-3 border-b border-amber-300 pb-3 font-serif text-2xl font-bold text-slate-800 sm:text-3xl">
                  {selectedCertificate.studentName}
                </h3>

                <p className="mt-6 text-sm leading-6 text-slate-600">
                  For successfully completing the course
                </p>

                <h4 className="mt-3 text-xl font-bold text-brand-700 sm:text-2xl">
                  {selectedCertificate.courseTitle}
                </h4>

                <p className="mt-4 text-sm text-slate-600">
                  Instructor: {selectedCertificate.instructor}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-amber-200 pt-6 text-left">

                  <div>
                    <p className="text-xs text-slate-500">
                      Completion Date
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCertificate.completionDate}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">
                      Certificate ID
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {selectedCertificate.certificateId}
                    </p>
                  </div>

                </div>

                <div className="mt-8 flex justify-center">
                  <div className="border-t border-slate-400 px-8 pt-2 text-center">
                    <p className="text-sm font-semibold text-slate-800">
                      Learnify
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Authorized Learning Platform
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-wrap justify-end gap-3 print:hidden">

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-heading transition hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <Download size={17} />
                Download / Print
              </button>

            </div>

          </div>

        </div>

      )}

      {/* Print Styles */}
      <style>
        {`
          @media print {
            @page {
              size: landscape;
              margin: 10mm;
            }

            body * {
              visibility: hidden;
            }

            #certificate-print-area,
            #certificate-print-area * {
              visibility: visible;
            }

            #certificate-print-area {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              border: 4px double #d4a017;
            }
          }
        `}
      </style>

    </div>
  )
}

export default StudentCertificatesPage

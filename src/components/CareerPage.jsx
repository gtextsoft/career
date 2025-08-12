/*
  CareerPage.jsx
  - React component using TailwindCSS + Framer Motion
  - Replace APPLY_URL with your form link
  - Replace team image URLs with real photos in /public or remote URLs
  - Drop into a React project that has TailwindCSS and framer-motion installed

  Usage: import CareerPage from './CareerPage'
         <CareerPage />
*/

import React from 'react'
import { motion as Motion } from 'framer-motion'

const APPLY_URL = 'https://your-form-link.example.com' // <-- REPLACE with your form URL

// No open roles currently — collecting interest instead
// const jobs = []

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-indigo-50">
      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Motion.div initial={{ x: -40, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-gray-900">
                Join our <span className="text-indigo-600">Talent Network</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-xl">
                We currently don’t have open roles. If you’re skilled and mission‑driven, share your profile — we’ll reach out when there’s a strong match.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transform transition">
                  Express Interest
                </a>
              </div>

              <div className="mt-6 text-sm text-gray-500">
                <strong>One form, future opportunities.</strong> Tell us what you do best and where you’d like to contribute.
              </div>
            </Motion.div>

            <Motion.div initial={{ scale: 0.95, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 border border-indigo-100">
                <div className="p-8 sm:p-10">
                  <div className="text-sm font-semibold text-indigo-700">Stephen Akintayo Foundation</div>
                  <div className="mt-2 text-2xl font-extrabold text-gray-900">Talent Network</div>
                  <p className="mt-3 text-sm text-gray-600 max-w-sm">
                    Share your profile today. We’ll contact you as soon as a role opens that matches your skills and interests.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
                    {['Engineering', 'Design', 'Programs', 'Partnerships', 'Comms', 'Operations'].map((tag) => (
                      <span key={tag} className="inline-flex items-center justify-center rounded-lg bg-white/80 border border-indigo-100 px-3 py-2 text-sm text-gray-700 shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 pb-24 -mt-4">
        {/* What we look for / How it works */}
        <section id="how" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
            <h3 className="text-xl font-bold text-gray-900">What we look for</h3>
            <ul className="mt-4 space-y-3 text-gray-600 list-inside list-disc">
              <li>Engineering, Data, or Product skills</li>
              <li>Design, Content, or Communications</li>
              <li>Programs, Partnerships, or Operations</li>
              <li>Evidence of ownership, empathy and impact</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
            <h3 className="text-xl font-bold text-gray-900">How it works</h3>
            <ol className="mt-4 space-y-3 text-gray-600 list-decimal list-inside">
              <li>Share your profile and interests (the form)</li>
              <li>We review for potential fits</li>
              <li>We’ll reach out when a matching need opens</li>
              <li>Conversation, task (if needed), then team match</li>
            </ol>
            <div className="mt-6">
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg">
                Express Interest
              </a>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900">How we work</h3>
          <p className="mt-2 text-sm text-gray-600">Curious, kind and mission‑driven. These principles guide our team.</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[{
              title: 'Ownership', desc: 'We move with agency and bias to action.'
            },{
              title: 'Craft', desc: 'We care about quality and continuous improvement.'
            },{
              title: 'Impact', desc: 'We measure success by the lives we improve.'
            }].map(v => (
              <div key={v.title} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="font-semibold text-gray-900">{v.title}</div>
                <div className="mt-1 text-sm text-gray-600">{v.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Removed job list: no open roles currently */}

        {/* CTA band */}
        <section className="mt-12 rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-2xl font-bold">Ready to make a difference?</h4>
              <p className="mt-2 text-sm opacity-90">Tell us what you’re great at — we’ll reach out when there’s a fit.</p>
            </div>
            <div>
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold shadow-lg">
                Express Interest
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Floating CTA */}
      <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="fixed right-6 bottom-6 z-50 shadow-2xl">
        <button aria-label="Express interest" className="flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-purple-600 text-white font-semibold hover:scale-105 transform transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          Express Interest
        </button>
      </a>

      <footer className="mt-20 py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} Stephen Akintayo Foundation • Building leaders, changing lives</footer>
    </div>
  )
}



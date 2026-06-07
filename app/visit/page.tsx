'use client'

import { useState } from 'react'
import styles from '@/app/visit/Visit.page.module.css'
import Footer from '@/app/components/Footer'

export default function VisitPage() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [partySize, setPartySize] = useState('')
  const [notes, setNotes] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <main>
      <div className={styles.visitContent}>

        {/* ── LEFT: INFO ── */}
        <div className={styles.visitInfo}>
          <p className={`section-eyebrow ${styles.eyebrow}`}>Visit</p>
          <h1 className={styles.visitHeading}>Come sit with us.</h1>
          <p className={styles.visitNote}>
            Reservations are recommended but a few seats at the fire-bar are
            always held for walk-ins.
          </p>

          <div className={styles.detailGroup}>
            <p className={styles.detailLabel}>Address</p>
            <p className={styles.detailValue}>
              42 Acacia Lane<br />
              Brooklyn, NY 11211
            </p>
          </div>

          <div className={styles.detailGroup}>
            <p className={styles.detailLabel}>Hours</p>
            <p className={styles.detailValue}>
              Tuesday – Thursday · 5:30 – 10pm<br />
              Friday – Saturday · 5:30 – 11pm<br />
              Sunday · 5 – 9pm<br />
              <span className={styles.closed}>Closed Monday</span>
            </p>
          </div>

          <div className={styles.detailGroup}>
            <p className={styles.detailLabel}>Contact</p>
            <p className={styles.detailValue}>
              (718) 555-0199<br />
              hello@savanna.restaurant
            </p>
          </div>
        </div>

        {/* ── RIGHT: FORM ── */}
        <div className={styles.formWrap}>
          {!submitted ? (
            <>
              <h2 className={styles.formTitle}>Request a table</h2>
              <p className={styles.formSubtitle}>We&apos;ll confirm by email within a few hours.</p>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="f-name">Name</label>
                  <input
                    className={styles.formInput}
                    id="f-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="f-email">Email</label>
                  <input
                    className={styles.formInput}
                    id="f-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} htmlFor="f-date">Date</label>
                    <input
                      className={styles.formInput}
                      id="f-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel} htmlFor="f-time">Time</label>
                    <input
                      className={styles.formInput}
                      id="f-time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="f-party">Party Size</label>
                  <input
                    className={styles.formInput}
                    id="f-party"
                    type="number"
                    min="1"
                    max="12"
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel} htmlFor="f-notes">Notes</label>
                  <textarea
                    className={styles.formTextarea}
                    id="f-notes"
                    placeholder="Allergies, occasion, seating preference..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className={styles.btnSubmit}>
                  Request Reservation
                </button>
              </form>
            </>
          ) : (
            <div className={styles.formSuccess}>
              <div className={styles.successIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className={styles.successTitle}>You&apos;re on our list.</h3>
              <p className={styles.successBody}>
                We&apos;ll confirm your reservation at <strong>{email}</strong>
                <br />within a few hours. See you soon.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
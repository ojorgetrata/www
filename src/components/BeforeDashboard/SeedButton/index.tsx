'use client'

import React, { Fragment, useCallback, useState } from 'react'
import { toast } from '@payloadcms/ui'

import './index.scss'

const SuccessMessage: React.FC = () => (
  <div>
    Database seeded! You can now{' '}
    <a target="_blank" href="/">
      visit your website
    </a>
  </div>
)

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<null | string>(null)
  const [showConfirm, setShowConfirm] = useState(false)

  const runSeed = useCallback(() => {
    if (seeded) {
      toast.info('Database already seeded.')
      return
    }
    if (loading) {
      toast.info('Seeding already in progress.')
      return
    }
    if (error) {
      toast.error(`An error occurred, please refresh and try again.`)
      return
    }

    setLoading(true)

    const promise = new Promise((resolve, reject) => {
      try {
        fetch('/next/seed', { method: 'POST', credentials: 'include' })
          .then((res) => {
            if (res.ok) {
              resolve(true)
              setSeeded(true)
            } else {
              reject('An error occurred while seeding.')
            }
          })
          .catch((error) => {
            reject(error)
          })
      } catch (error) {
        reject(error)
      }
    })

    toast.promise(promise, {
      loading: 'Seeding with data....',
      success: <SuccessMessage />,
      error: 'An error occurred while seeding.',
    })

    promise
      .catch((err) => {
        setError(err instanceof Error ? err.message : String(err))
      })
      .finally(() => {
        setLoading(false)
      })
  }, [loading, seeded, error])

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (seeded || loading) {
      runSeed()
      return
    }
    setShowConfirm(true)
  }, [seeded, loading, runSeed])

  return (
    <Fragment>
      <button className="seedButton" onClick={handleClick}>
        Seed database
      </button>

      {showConfirm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
          role="dialog"
          aria-modal="true"
          onClick={() => setShowConfirm(false)}
        >
          <div
            style={{
              background: 'var(--theme-elevation-50, var(--theme-bg, #1a1a1a))',
              color: 'var(--theme-text, #fff)',
              border: '1px solid var(--theme-elevation-150, #333)',
              borderRadius: '8px',
              maxWidth: '480px',
              width: '100%',
              padding: '24px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ marginTop: 0, marginBottom: '12px', color: 'var(--theme-error-500, #ff6b6b)' }}>
              Warning: destructive action
            </h3>
            <p style={{ marginTop: 0, marginBottom: '20px', lineHeight: 1.5 }}>
              This will seed/reset database content and may overwrite existing data. Are you sure you want to continue?
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--theme-elevation-250, #555)',
                  background: 'transparent',
                  color: 'var(--theme-text, #fff)',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirm(false)
                  runSeed()
                }}
                style={{
                  padding: '8px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--theme-error-500, #dc2626)',
                  background: 'var(--theme-error-500, #dc2626)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Yes, seed database
              </button>
            </div>
          </div>
        </div>
      )}
    </Fragment>
  )
}

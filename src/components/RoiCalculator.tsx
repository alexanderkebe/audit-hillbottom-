'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, TrendingUp, Percent, CheckCircle2 } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [propertyType, setPropertyType] = useState<'kaza' | 'village'>('kaza');
  const [purchasePrice, setPurchasePrice] = useState<number>(140000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(30);
  const [loanTermMonths, setLoanTermMonths] = useState<number>(24);
  const [expectedYieldPercent, setExpectedYieldPercent] = useState<number>(11);

  const downPaymentAmount = (purchasePrice * downPaymentPercent) / 100;
  const remainingBalance = purchasePrice - downPaymentAmount;
  const monthlyInstallment = remainingBalance / loanTermMonths;
  const estimatedAnnualRentalIncome = (purchasePrice * expectedYieldPercent) / 100;
  const estimatedMonthlyRentalIncome = estimatedAnnualRentalIncome / 12;

  return (
    <section className="section" id="roi-calc">

      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            05 / Diaspora Financial Tool
          </span>
          <h2 className="section-title">
            Payment Plan & ROI Calculator
          </h2>
          <p className="section-desc">
            An interactive investment simulator helping Diaspora & local buyers estimate initial down payments, construction installment schedules, and rental yields in Addis Ababa.
          </p>
        </div>

        <div className="calc-grid">
          {/* Controls */}
          <div className="calc-panel">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>
              Investment Parameters
            </h3>

            <div className="input-group">
              <label className="input-label">
                <span>Select Development</span>
                <span className="mono" style={{ color: 'var(--accent-primary)' }}>
                  {propertyType === 'kaza' ? 'Urban-Kaza (Kazanchis)' : 'Hill Bottom Village (Ayat)'}
                </span>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  className={`btn-secondary ${propertyType === 'kaza' ? 'btn-primary' : ''}`}
                  onClick={() => {
                    setPropertyType('kaza');
                    setPurchasePrice(140000);
                  }}
                  style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Urban-Kaza
                </button>
                <button
                  className={`btn-secondary ${propertyType === 'village' ? 'btn-primary' : ''}`}
                  onClick={() => {
                    setPropertyType('village');
                    setPurchasePrice(240000);
                  }}
                  style={{ padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  Village Enclave
                </button>
              </div>
            </div>

            <div className="input-group">
              <div className="input-label">
                <span>Property Value (USD)</span>
                <span className="mono">${purchasePrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={80000}
                max={350000}
                step={5000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="range-slider"
              />
            </div>

            <div className="input-group">
              <div className="input-label">
                <span>Down Payment (%)</span>
                <span className="mono">{downPaymentPercent}%</span>
              </div>
              <input
                type="range"
                min={15}
                max={50}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="range-slider"
              />
            </div>

            <div className="input-group">
              <div className="input-label">
                <span>Installment Duration</span>
                <span className="mono">{loanTermMonths} Months</span>
              </div>
              <input
                type="range"
                min={12}
                max={36}
                step={6}
                value={loanTermMonths}
                onChange={(e) => setLoanTermMonths(Number(e.target.value))}
                className="range-slider"
              />
            </div>

            <div className="input-group">
              <div className="input-label">
                <span>Est. Rental Yield (%)</span>
                <span className="mono">{expectedYieldPercent}% / yr</span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                step={0.5}
                value={expectedYieldPercent}
                onChange={(e) => setExpectedYieldPercent(Number(e.target.value))}
                className="range-slider"
              />
            </div>
          </div>

          {/* Breakdown Results */}
          <div className="calc-panel">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>
              Estimated Financial Breakdown
            </h3>

            <div className="results-box">
              <div className="metric-row">
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Initial Down Payment ({downPaymentPercent}%):</span>
                <span className="metric-val">${downPaymentAmount.toLocaleString()}</span>
              </div>

              <div className="metric-row">
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Remaining Balance:</span>
                <span className="metric-val" style={{ color: 'var(--text-primary)' }}>
                  ${remainingBalance.toLocaleString()}
                </span>
              </div>

              <div className="metric-row">
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Est. Monthly Installment ({loanTermMonths} mo):</span>
                <span className="metric-val">
                  ${Math.round(monthlyInstallment).toLocaleString()} <span style={{ fontSize: '0.75rem', fontWeight: 400 }}>/mo</span>
                </span>
              </div>

              <div className="metric-row">
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Est. Monthly Rental Return:</span>
                <span className="metric-val" style={{ color: 'var(--good)' }}>
                  +${Math.round(estimatedMonthlyRentalIncome).toLocaleString()} <span style={{ fontSize: '0.75rem', fontWeight: 400 }}>/mo</span>
                </span>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', background: 'var(--good-bg)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(63,138,86,0.3)', display: 'flex', gap: '0.75rem' }}>
              <CheckCircle2 size={20} className="text-good" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                <strong>Diaspora Direct FX Eligible:</strong> Compliant with National Bank of Ethiopia foreign currency residential purchase guidelines.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

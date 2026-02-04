import { ExtendedWarrantyResult } from '../logic/extendedWarrantyCalculations';
interface Props { result: ExtendedWarrantyResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtMo = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
    return (<div className="results-panel"><h2>Estimated Extended Warranty Cost</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated total warranty cost</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmtMo(result.monthlyEquivalentLow)}</div><div className="stat-label">Monthly Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmtMo(result.monthlyEquivalentHigh)}</div><div className="stat-label">Monthly High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not an official warranty quote.</p>
    </div>);
}

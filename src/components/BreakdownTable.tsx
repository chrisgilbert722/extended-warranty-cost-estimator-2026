import { ExtendedWarrantyResult, ExtendedWarrantyInput } from '../logic/extendedWarrantyCalculations';
interface Props { result: ExtendedWarrantyResult; inputs: ExtendedWarrantyInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const fmtMo = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
    const ageLabels = { new: 'New (0–3 yrs)', mid: 'Mid (4–7 yrs)', old: 'Old (8+ yrs)' } as const;
    const mileageLabels = { low: 'Low', average: 'Average', high: 'High' } as const;
    const lengthLabels = { short: '2 Years', medium: '3 Years', long: '5 Years' } as const;
    const levelLabels = { basic: 'Basic', standard: 'Standard', comprehensive: 'Comprehensive' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Vehicle Age</td><td style={{ textAlign: 'right' }}>{ageLabels[inputs.vehicleAge]}</td></tr>
        <tr><td>Mileage</td><td style={{ textAlign: 'right' }}>{mileageLabels[inputs.mileage]}</td></tr>
        <tr><td>Coverage Length</td><td style={{ textAlign: 'right' }}>{lengthLabels[inputs.coverageLength]}</td></tr>
        <tr><td>Coverage Level</td><td style={{ textAlign: 'right' }}>{levelLabels[inputs.coverageLevel]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Coverage Premium</td><td style={{ textAlign: 'right' }}>{fmt(result.coveragePremiumLow)} &ndash; {fmt(result.coveragePremiumHigh)}</td></tr>
        <tr><td>Monthly Equivalent</td><td style={{ textAlign: 'right' }}>{fmtMo(result.monthlyEquivalentLow)} &ndash; {fmtMo(result.monthlyEquivalentHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Warranty Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}

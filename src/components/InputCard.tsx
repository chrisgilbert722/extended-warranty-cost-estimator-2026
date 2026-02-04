import { ExtendedWarrantyInput } from '../logic/extendedWarrantyCalculations';
interface Props { inputs: ExtendedWarrantyInput; setInputs: (v: ExtendedWarrantyInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Vehicle Age</label><select value={inputs.vehicleAge} onChange={e => u('vehicleAge', e.target.value)}><option value="new">New (0–3 years)</option><option value="mid">Mid (4–7 years)</option><option value="old">Old (8+ years)</option></select></div>
            <div className="input-group"><label>Mileage</label><select value={inputs.mileage} onChange={e => u('mileage', e.target.value)}><option value="low">Low (under 30k)</option><option value="average">Average (30k–75k)</option><option value="high">High (75k+)</option></select></div>
            <div className="input-group"><label>Coverage Length</label><select value={inputs.coverageLength} onChange={e => u('coverageLength', e.target.value)}><option value="short">Short (2 years)</option><option value="medium">Medium (3 years)</option><option value="long">Long (5 years)</option></select></div>
            <div className="input-group"><label>Coverage Level</label><select value={inputs.coverageLevel} onChange={e => u('coverageLevel', e.target.value)}><option value="basic">Basic (powertrain only)</option><option value="standard">Standard (major systems)</option><option value="comprehensive">Comprehensive (bumper-to-bumper)</option></select></div>
        </div></div>);
}

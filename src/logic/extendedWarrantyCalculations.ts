export interface ExtendedWarrantyInput {
    vehicleAge: 'new' | 'mid' | 'old';
    mileage: 'low' | 'average' | 'high';
    coverageLength: 'short' | 'medium' | 'long';
    coverageLevel: 'basic' | 'standard' | 'comprehensive';
}

export interface ExtendedWarrantyResult {
    totalCostLow: number;
    totalCostHigh: number;
    monthlyEquivalentLow: number;
    monthlyEquivalentHigh: number;
    coveragePremiumLow: number;
    coveragePremiumHigh: number;
    avgTotalCost: number;
}

export function calculateExtendedWarranty(input: ExtendedWarrantyInput): ExtendedWarrantyResult {
    const baseCosts = {
        basic: { low: 800, high: 1400 },
        standard: { low: 1400, high: 2400 },
        comprehensive: { low: 2400, high: 4000 },
    } as const;

    const vehicleAgeMultipliers = {
        new: 0.8,
        mid: 1.0,
        old: 1.5,
    } as const;

    const mileageMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.3,
    } as const;

    const coverageLengthMultipliers = {
        short: { low: 0.6, high: 0.7 },
        medium: { low: 1.0, high: 1.0 },
        long: { low: 1.4, high: 1.6 },
    } as const;

    const coverageMonths = {
        short: 24,
        medium: 36,
        long: 60,
    } as const;

    const base = baseCosts[input.coverageLevel];
    const ageMult = vehicleAgeMultipliers[input.vehicleAge];
    const mileMult = mileageMultipliers[input.mileage];
    const lengthMult = coverageLengthMultipliers[input.coverageLength];
    const months = coverageMonths[input.coverageLength];

    const totalCostLow = Math.round(base.low * ageMult * mileMult * lengthMult.low);
    const totalCostHigh = Math.round(base.high * ageMult * mileMult * lengthMult.high);

    const monthlyEquivalentLow = Math.round((totalCostLow / months) * 100) / 100;
    const monthlyEquivalentHigh = Math.round((totalCostHigh / months) * 100) / 100;

    const coveragePremiumLow = totalCostLow - base.low;
    const coveragePremiumHigh = totalCostHigh - base.high;

    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        monthlyEquivalentLow,
        monthlyEquivalentHigh,
        coveragePremiumLow,
        coveragePremiumHigh,
        avgTotalCost,
    };
}

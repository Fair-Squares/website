/** Illustrative acquisition scenario, using the prototype's whole-euro rent rule. */
export const TARGET_RETURN_BPS = 300

export interface HousingScenarioInput {
  pooledFunding: number
  acquisitionCost: number
  comparisonMonthlyRent: number
}

export function calculateHousingScenario(input: HousingScenarioInput) {
  for (const [name, value] of Object.entries(input)) {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new Error(`${name} must be a positive whole-euro amount.`)
    }
  }
  const { pooledFunding, acquisitionCost, comparisonMonthlyRent } = input
  const homes = Math.floor(pooledFunding / acquisitionCost)
  const deployedCapital = homes * acquisitionCost
  const unusedCapital = pooledFunding - deployedCapital
  // HousingFund.get_expected_annual_rent / get_expected_monthly_rent:
  // integer arithmetic, floor annual rent first, then floor monthly rent.
  const annualRentTarget = Number(BigInt(acquisitionCost) * BigInt(TARGET_RETURN_BPS) / BigInt(10_000))
  const monthlyRent = Math.floor(annualRentTarget / 12)
  const annualGrossRent = homes * monthlyRent * 12
  const monthlySavingPerHome = comparisonMonthlyRent - monthlyRent
  const rentReductionPct = (monthlySavingPerHome / comparisonMonthlyRent) * 100
  const meetsAffordabilityTarget = BigInt(monthlyRent) * BigInt(100) <= BigInt(comparisonMonthlyRent) * BigInt(80)
  return {
    homes, deployedCapital, unusedCapital, annualRentTarget, monthlyRent,
    annualGrossRent, monthlySavingPerHome, rentReductionPct,
    meetsAffordabilityTarget,
  }
}

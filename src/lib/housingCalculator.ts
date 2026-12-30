/** Illustrative purchase scenario. Every amount comes from the reader; no return is assumed. */
export interface HousingScenarioInput {
  pooledFunding: number
  acquisitionCost: number
  monthlyRent: number
  comparisonMonthlyRent: number
}

export function calculateHousingScenario(input: HousingScenarioInput) {
  for (const [name, value] of Object.entries(input)) {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new Error(`${name} must be a positive whole-euro amount.`)
    }
  }
  const { pooledFunding, acquisitionCost, monthlyRent, comparisonMonthlyRent } = input
  const homes = Math.floor(pooledFunding / acquisitionCost)
  const deployedCapital = homes * acquisitionCost
  const unusedCapital = pooledFunding - deployedCapital
  const annualRentPerHome = monthlyRent * 12
  const annualGrossRent = homes * annualRentPerHome
  const monthlySavingPerHome = comparisonMonthlyRent - monthlyRent
  return { homes, deployedCapital, unusedCapital, annualRentPerHome, annualGrossRent, monthlySavingPerHome }
}

import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { Language, Sector } from '../../shared/site'
import { Card, Container, NumberField } from '../../shared/ui'
import { coolingEstimate, facadeEstimate, pipelineEstimate, powerEstimate } from './formulas'
import styles from './estimate.module.css'

const inputLimit = 1_000_000_000_000
const maxPipelineRate = 2_000_000
const projects = {
  pavlodar: { length: 4000, budget: 6_300_000_000, diameter: 'D500–1000' },
  ekibastuz: { length: 400, budget: 467_000_000, diameter: 'D400–500' },
}
type Project = keyof typeof projects
type Row = readonly [label: string, value: string]

function bounded(value: string, max = inputLimit) {
  return Math.min(Math.max(Number(value) || 0, 0), max)
}

function useEstimateInput(initial: number, max = inputLimit, integer = false) {
  const [value, onChange] = useState(String(initial))
  const numeric = bounded(value, max)
  return {
    value: integer ? Math.round(numeric) : numeric,
    field: { value, onChange, max, integer },
  }
}

function useFormatting(language: Language) {
  const locale = { ru: 'ru-KZ', kk: 'kk-KZ', en: 'en', zh: 'zh-CN' }[language]
  const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const money = new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'KZT', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0,
  })
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 })
  return {
    number: (value: number) => decimal.format(value),
    money: (value: number) => money.format(value),
    percent: (value: number) => percent.format(value),
  }
}

function Rows({ rows }: { rows: Row[] }) {
  return <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

function EstimatePanels({ children, results, note }: { children: ReactNode; results: Row[]; note?: string }) {
  const { t } = useTranslation()
  return (
    <div className={styles.panels}>
      <Card className={styles.inputs}>
        <h3>{t('estimate.inputs')}</h3>
        {children}
      </Card>
      <Card className={styles.results}>
        <h3>{t('estimate.results')}</h3>
        <div aria-live="polite" aria-atomic="true"><Rows rows={results} /></div>
        <p>{t('estimate.note')}</p>
        {note && <p>{note}</p>}
      </Card>
    </div>
  )
}

function Pipelines({ language }: { language: Language }) {
  const { t } = useTranslation()
  const format = useFormatting(language)
  const [project, setProject] = useState<Project>('pavlodar')
  const rate = useEstimateInput(500_000, maxPipelineRate, true)
  const { length, budget, diameter } = projects[project]
  const estimate = pipelineEstimate(length, budget, rate.value)
  const overBudget = estimate.difference < 0
  const priceLabel = t('estimate.pipelines.price')
  const rows: Row[] = [
    [t('estimate.pipelines.cost'), format.money(estimate.cost)],
    [t(overBudget ? 'estimate.pipelines.overrun' : 'estimate.pipelines.difference'), format.money(Math.abs(estimate.difference))],
    [t(overBudget ? 'estimate.pipelines.increase' : 'estimate.pipelines.reduction'), estimate.change === null ? '—' : format.percent(Math.abs(estimate.change))],
    [t('estimate.pipelines.ratio'), estimate.budgetToCost === null ? '—' : `${format.number(estimate.budgetToCost)} ×`],
  ]

  return (
    <EstimatePanels results={rows}>
      <div className={styles.projects} role="group" aria-label={t('estimate.pipelines.site')}>
        {(['pavlodar', 'ekibastuz'] as const).map(option => (
          <button key={option} type="button" aria-pressed={project === option} onClick={() => setProject(option)}>
            {t(`estimate.pipelines.${option}`)}
          </button>
        ))}
      </div>
      <Rows rows={[
        [t('estimate.pipelines.site'), t(`estimate.pipelines.${project}`)],
        [t('estimate.pipelines.length'), `${format.number(length)} ${t('units.m')} · ${diameter}`],
        [t('estimate.pipelines.budget'), format.money(budget)],
      ]} />
      <NumberField label={priceLabel} unit={`₸/${t('units.m')}`} {...rate.field} />
      <input
        className={styles.range}
        type="range"
        min={0}
        max={maxPipelineRate}
        step={1}
        aria-label={priceLabel}
        aria-valuetext={`${format.money(rate.value)}/${t('units.m')}`}
        value={rate.value}
        onChange={event => rate.field.onChange(event.currentTarget.value)}
      />
    </EstimatePanels>
  )
}

function Power({ language }: { language: Language }) {
  const { t } = useTranslation()
  const format = useFormatting(language)
  const length = useEstimateInput(20, 100_000)
  const contract = useEstimateInput(750_000_000)
  const cost = useEstimateInput(600_000_000)
  const estimate = powerEstimate(length.value, contract.value, cost.value)

  return (
    <EstimatePanels note={t('estimate.power.note')} results={[
      [t('estimate.power.difference'), format.money(estimate.difference)],
      [t('estimate.power.unitCost'), estimate.unitCost === null ? '—' : `${format.money(estimate.unitCost)}/${t('units.km')}`],
    ]}>
      <NumberField label={t('estimate.power.length')} unit={t('units.km')} {...length.field} />
      <NumberField label={t('estimate.power.contract')} unit="₸" {...contract.field} />
      <NumberField label={t('estimate.power.cost')} unit="₸" {...cost.field} />
    </EstimatePanels>
  )
}

function Facades({ language }: { language: Language }) {
  const { t } = useTranslation()
  const format = useFormatting(language)
  const buildings = useEstimateInput(12, 1000, true)
  const area = useEstimateInput(1800, 100_000)
  const ownRate = useEstimateInput(18_000, 10_000_000)
  const alternativeRate = useEstimateInput(24_000, 10_000_000)
  const estimate = facadeEstimate(buildings.value, area.value, ownRate.value, alternativeRate.value)
  const unit = `₸/${t('units.m2')}`

  return (
    <EstimatePanels results={[
      [t('estimate.facades.cost'), format.money(estimate.ownCost)],
      [t('estimate.facades.alternativeCost'), format.money(estimate.alternativeCost)],
      [t('estimate.facades.difference'), format.money(estimate.difference)],
    ]}>
      <NumberField label={t('estimate.facades.buildings')} {...buildings.field} />
      <NumberField label={t('estimate.facades.area')} unit={t('units.m2')} {...area.field} />
      <NumberField label={t('estimate.facades.ownRate')} unit={unit} {...ownRate.field} />
      <NumberField label={t('estimate.facades.alternativeRate')} unit={unit} {...alternativeRate.field} />
    </EstimatePanels>
  )
}

function Cooling({ language }: { language: Language }) {
  const { t } = useTranslation()
  const format = useFormatting(language)
  const area = useEstimateInput(4200, 1_000_000)
  const load = useEstimateInput(120, 100_000)
  const estimate = coolingEstimate(area.value, load.value)

  return (
    <EstimatePanels note={t('estimate.cooling.note')} results={[
      [t('estimate.cooling.capacity'), `${format.number(estimate.kilowatts)} ${t('units.kw')}`],
      [t('estimate.cooling.btu'), `${format.number(estimate.btuPerHour)} ${t('units.btu')}`],
    ]}>
      <NumberField label={t('estimate.cooling.area')} unit={t('units.m2')} {...area.field} />
      <NumberField label={t('estimate.cooling.load')} unit={t('units.load')} {...load.field} />
    </EstimatePanels>
  )
}

const calculators = { pipelines: Pipelines, power: Power, facades: Facades, cooling: Cooling }

export function Calculator({ sector, language }: { sector: Sector; language: Language }) {
  const { t } = useTranslation()
  const Estimate = calculators[sector]
  return (
    <section id="estimate" className={styles.estimate}>
      <Container>
        <h2>{t('estimate.title')}</h2>
        <Estimate language={language} />
      </Container>
    </section>
  )
}

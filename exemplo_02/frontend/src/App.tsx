import { useState, type FormEvent } from 'react'
import { Search, MapPin, Wind, Sun, Droplets, Thermometer, Umbrella, Loader2 } from 'lucide-react'
import {
  getCondition,
  getBackgroundGradient,
  uvLabel,
  type WeatherData,
} from '@/lib/weather'
import { ForecastChart } from '@/components/ForecastChart'

const API_BASE = 'http://localhost:3000'

type Status = 'idle' | 'loading' | 'success' | 'error'

function App() {
  const [city, setCity] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [data, setData] = useState<WeatherData | null>(null)

  const search = async (query: string) => {
    const trimmed = query.trim()
    if (!trimmed) return

    setStatus('loading')
    setError('')

    try {
      const response = await fetch(`${API_BASE}/weather?city=${encodeURIComponent(trimmed)}`)
      const body = await response.json()

      if (!response.ok) {
        setError(body?.error ?? 'Não foi possível obter o clima.')
        setStatus('error')
        setData(null)
        return
      }

      setData(body as WeatherData)
      setStatus('success')
    } catch {
      setError('Não foi possível conectar ao servidor. Verifique sua conexão.')
      setStatus('error')
      setData(null)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    search(city)
  }

  const gradient = data
    ? getBackgroundGradient(data.current.weatherCode, data.current.isDay)
    : 'from-sky-500 via-blue-600 to-indigo-800'

  const condition = data ? getCondition(data.current.weatherCode, data.current.isDay) : null
  const ConditionIcon = condition?.icon

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-b ${gradient} transition-colors duration-700`}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-4 py-8 sm:py-12">
        {/* Busca */}
        <form onSubmit={handleSubmit} className="relative mb-6">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Buscar cidade..."
            className="w-full rounded-full bg-white/15 py-3 pl-12 pr-4 text-white placeholder-white/60 outline-none ring-1 ring-white/20 backdrop-blur-md transition focus:bg-white/20 focus:ring-white/40"
          />
        </form>

        {/* Estado inicial */}
        {status === 'idle' && (
          <div className="flex flex-1 flex-col items-center justify-center text-center text-white/80">
            <Sun className="mb-4 h-16 w-16 text-white/60" />
            <p className="text-lg font-medium">Painel de Clima</p>
            <p className="mt-1 text-sm text-white/60">
              Digite uma cidade para ver o clima atual e a previsão de 7 dias.
            </p>
          </div>
        )}

        {/* Carregando */}
        {status === 'loading' && (
          <div className="flex flex-1 flex-col items-center justify-center text-white/80">
            <Loader2 className="h-10 w-10 animate-spin" />
            <p className="mt-3 text-sm">Buscando clima...</p>
          </div>
        )}

        {/* Erro */}
        {status === 'error' && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="rounded-3xl bg-white/10 px-6 py-8 backdrop-blur-md ring-1 ring-white/15">
              <p className="text-lg font-semibold text-white">Ops!</p>
              <p className="mt-2 text-sm text-white/80">{error}</p>
            </div>
          </div>
        )}

        {/* Sucesso */}
        {status === 'success' && data && (
          <div className="flex flex-col gap-5">
            {/* Clima atual */}
            <div className="flex flex-col items-center text-center text-white">
              <div className="flex items-center gap-1.5 text-white/90">
                <MapPin className="h-4 w-4" />
                <span className="text-lg font-medium">
                  {data.location.name}
                  {data.location.admin1 ? `, ${data.location.admin1}` : ''}
                </span>
              </div>
              {data.location.country && (
                <span className="text-sm text-white/60">{data.location.country}</span>
              )}

              <div className="mt-2 text-7xl font-thin tracking-tighter">
                {Math.round(data.current.temperature)}°
              </div>

              {condition && ConditionIcon && (
                <div className="flex items-center gap-2 text-white/90">
                  <ConditionIcon className="h-6 w-6" />
                  <span className="text-lg">{condition.label}</span>
                </div>
              )}

              <p className="mt-1 text-sm text-white/70">
                Sensação de {Math.round(data.current.apparentTemperature)}°
              </p>
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <MetricCard
                icon={<Thermometer className="h-4 w-4" />}
                label="Sensação"
                value={`${Math.round(data.current.apparentTemperature)}°`}
              />
              <MetricCard
                icon={<Droplets className="h-4 w-4" />}
                label="Umidade"
                value={`${Math.round(data.current.humidity)}%`}
              />
              <MetricCard
                icon={<Umbrella className="h-4 w-4" />}
                label="Chuva"
                value={`${Math.round(data.current.precipitationProbability)}%`}
              />
              <MetricCard
                icon={<Wind className="h-4 w-4" />}
                label="Vento"
                value={`${Math.round(data.current.windSpeed)} km/h`}
              />
              <MetricCard
                icon={<Sun className="h-4 w-4" />}
                label="Índice UV"
                value={`${Math.round(data.current.uvIndex)} · ${uvLabel(data.current.uvIndex)}`}
              />
            </div>

            {/* Previsao 7 dias */}
            <ForecastChart daily={data.daily} />
          </div>
        )}
      </div>
    </div>
  )
}

interface MetricCardProps {
  icon: React.ReactNode
  label: string
  value: string
}

function MetricCard({ icon, label, value }: MetricCardProps) {
  return (
    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/15">
      <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-white/60">
        {icon}
        <span>{label}</span>
      </div>
      <p className="mt-2 text-xl font-medium text-white">{value}</p>
    </div>
  )
}

export default App

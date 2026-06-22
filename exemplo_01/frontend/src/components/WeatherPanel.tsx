import { useEffect, useState } from 'react'
import {
  Cloud,
  Droplets,
  Loader2,
  MapPin,
  Search,
  Thermometer,
  Umbrella,
  Wind,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  describeWeather,
  fetchWeatherByCity,
  fetchWeatherByCoords,
  type WeatherData,
} from '@/lib/weather'

function WeatherPanel() {
  const [city, setCity] = useState('')
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault()
    const query = city.trim()
    if (!query) return

    setLoading(true)
    setError(null)
    try {
      setData(await fetchWeatherByCity(query))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar o clima')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  // Opcional: tenta usar a localização do navegador para sugerir o clima inicial.
  useEffect(() => {
    if (!('geolocation' in navigator)) return

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        setLoading(true)
        setError(null)
        try {
          const weather = await fetchWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          )
          setData(weather)
          setCity(weather.location.name)
        } catch {
          // Silencioso: o usuário ainda pode buscar manualmente.
        } finally {
          setLoading(false)
        }
      },
      () => {
        // Permissão negada ou indisponível — ignora.
      },
      { timeout: 8000 }
    )
  }, [])

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Digite uma cidade..."
          className="flex-1 h-10 px-4 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background"
        />
        <Button type="submit" disabled={loading || !city.trim()}>
          {loading ? <Loader2 className="animate-spin" /> : <Search />}
          Buscar
        </Button>
      </form>

      {error && (
        <div className="rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {data && !error && (
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <MapPin className="size-4" />
            <span className="text-sm font-medium">
              {data.location.name}
              {data.location.admin1 ? `, ${data.location.admin1}` : ''}
              {data.location.country ? ` — ${data.location.country}` : ''}
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div>
              <div className="text-5xl font-bold text-foreground">
                {Math.round(data.current.temperature)}
                {data.units.temperature}
              </div>
              <div className="text-muted-foreground mt-1">
                {describeWeather(data.current.weatherCode)}
              </div>
            </div>
            <Cloud className="size-16 text-muted-foreground/60" />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <Metric
              icon={<Thermometer className="size-4" />}
              label="Sensação"
              value={`${Math.round(data.current.apparentTemperature)}${data.units.temperature}`}
            />
            <Metric
              icon={<Droplets className="size-4" />}
              label="Umidade"
              value={`${data.current.humidity}${data.units.humidity}`}
            />
            <Metric
              icon={<Wind className="size-4" />}
              label="Vento"
              value={`${Math.round(data.current.windSpeed)} ${data.units.windSpeed}`}
            />
            <Metric
              icon={<Umbrella className="size-4" />}
              label="Precipitação"
              value={`${data.current.precipitation} ${data.units.precipitation}`}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-secondary/50 px-3 py-2">
      <div className="text-muted-foreground">{icon}</div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold text-foreground">{value}</div>
      </div>
    </div>
  )
}

export default WeatherPanel

import CurrentWeather from './current-weather';
import WeatherMetrics from './weather-metrics';
import ForecastChart from './forecast-chart';
import type { WeatherReport } from '../types';

interface WeatherPanelProps {
  report: WeatherReport;
}

const WeatherPanel = ({ report }: WeatherPanelProps) => (
  <div className="flex flex-col gap-6">
    <CurrentWeather city={report.city} current={report.current} />
    <WeatherMetrics current={report.current} />
    <ForecastChart daily={report.daily} isDay={report.current.isDay} />
  </div>
);

export default WeatherPanel;

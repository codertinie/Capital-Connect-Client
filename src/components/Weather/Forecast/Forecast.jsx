import { Accordion, AccordionItem, AccordionItemButton, AccordionItemHeading, AccordionItemPanel } from "react-accessible-accordion";
import "./Forecast.css";

const Forecast = ({ data }) => {
  const dailyForecast = (data?.list || [])
    .filter((item) => item.dt_txt && item.dt_txt.includes("12:00:00"))
    .slice(0, 5);

  return (
    <>
      <label className="tittle">Next five days</label>
      <Accordion allowZeroExpanded>
        {dailyForecast.map((item) => {
          const forecastDate = new Date(item.dt * 1000);
          const dayLabel = forecastDate.toLocaleDateString([], { weekday: "long", day: "numeric", month: "short" });
          return (
            <AccordionItem key={item.dt}>
              <AccordionItemHeading>
                <AccordionItemButton>
                  <div className="daily-item">
                    <img alt="" className="icon-small" src={`icons/${item.weather?.[0]?.icon}.png`} />
                    <span className="day">{dayLabel}</span>
                    <span className="description">{item.weather?.[0]?.description || "—"}</span>
                    <span className="min-max">{Math.round(item.main.temp_min)}°C / {Math.round(item.main.temp_max)}°C</span>
                  </div>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <div className="daily-details-grid">
                  <div className="daily-details-grid-item"><label>Pressure</label><label>{item.main.pressure} hPa</label></div>
                  <div className="daily-details-grid-item"><label>Humidity</label><label>{item.main.humidity}%</label></div>
                  <div className="daily-details-grid-item"><label>Clouds</label><label>{item.clouds.all}%</label></div>
                  <div className="daily-details-grid-item"><label>Wind speed</label><label>{item.wind.speed} m/s</label></div>
                  <div className="daily-details-grid-item"><label>Sea level</label><label>{item.main.sea_level || "—"} m</label></div>
                  <div className="daily-details-grid-item"><label>Feels like</label><label>{Math.round(item.main.feels_like)}°C</label></div>
                </div>
              </AccordionItemPanel>
            </AccordionItem>
          );
        })}
      </Accordion>
      {dailyForecast.length === 0 && <p className="cc-empty">No daily forecast is available for this city.</p>}
    </>
  );
};
export default Forecast;

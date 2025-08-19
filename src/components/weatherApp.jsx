// import React, { useState } from "react";

// const API_KEY = "ad61fa4f2c0a929ad2473bd8b27822af";

// function WeatherApp() {
//     const [city, setCity] = useState("");
//     const [weather, setWeather] = useState(null);
//     const [unit, setUnit] = useState("metric");
//     const [error, setError] = useState("");

//     const getWeather = async ({ unitOverride, cityOverride } = {}) => {
//         try {
//             const useCity = cityOverride ?? city;
//             const useUnit = unitOverride ?? unit;

//             setError("");
//             if (!useCity) {
//                 setError("Please enter a city name");
//                 return;
//             }

//             const res = await fetch(
//                 `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(useCity)}&units=${useUnit}&appid=${API_KEY}`
//             );

//             if (!res.ok) {
//                 setError("City not found!");
//                 setWeather(null);
//                 return;
//             }

//             const data = await res.json();
//             setWeather(data);
//         } catch (err) {
//             setError("Error fetching weather data");
//         }
//     };


//     const toggleUnit = async () => {
//         const newUnit = unit === "metric" ? "imperial" : "metric";
//         setUnit(newUnit);
//         if (city) {
//             await getWeather({ unitOverride: newUnit });
//         }
//     };


//     return (
//         <div
//             style={{
//                 minHeight: "100vh",
//                 width: "100%",
//                 backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=80')`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 padding: "20px",
//                 fontFamily: "Segoe UI, sans-serif",
//                 boxSizing: "border-box",
//             }}
//         >

//             <div
//                 style={{
//                     background: "rgba(255,255,255,0.15)",
//                     borderRadius: "20px",
//                     padding: "40px 30px",
//                     width: "100%",
//                     maxWidth: "500px",
//                     boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
//                     backdropFilter: "blur(10px)",
//                     textAlign: "center",
//                 }}
//             >
//                 <h1
//                     style={{
//                         color: "white",
//                         fontSize: "2.5rem",
//                         fontWeight: "bold",
//                         marginBottom: "25px",
//                         textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
//                     }}
//                 >
//                     🌤️ Weather App
//                 </h1>


//                 <div
//                     style={{
//                         display: "flex",
//                         gap: "12px",
//                         marginBottom: "25px",
//                     }}
//                 >
//                     <input
//                         type="text"
//                         placeholder="Enter city..."
//                         value={city}
//                         onChange={(e) => setCity(e.target.value)}
//                         onKeyDown={(e) => {
//                             if (e.key === "Enter") getWeather();
//                         }}
//                         style={{
//                             flex: 1,
//                             padding: "14px 18px",
//                             borderRadius: "10px",
//                             border: "none",
//                             outline: "none",
//                             fontSize: "1rem",
//                             boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//                         }}
//                     />
//                     <button
//                         onClick={() => getWeather()}
//                         style={{
//                             padding: "14px 20px",
//                             borderRadius: "10px",
//                             border: "none",
//                             cursor: "pointer",
//                             background: "#ff9800",
//                             color: "white",
//                             fontSize: "1rem",
//                             fontWeight: "bold",
//                             boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
//                         }}
//                     >
//                         Search
//                     </button>


//                     {(weather || error) && (
//                         <button
//                             onClick={() => {
//                                 setCity("");
//                                 setWeather(null);
//                                 setError("");
//                             }}
//                             style={{
//                                 padding: "14px 20px",
//                                 borderRadius: "10px",
//                                 border: "none",
//                                 cursor: "pointer",
//                                 background: "#f44336",
//                                 color: "white",
//                                 fontSize: "1rem",
//                                 fontWeight: "bold",
//                                 boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
//                             }}
//                         >
//                             Reset
//                         </button>
//                     )}
//                 </div>


//                 {error && (
//                     <p style={{ color: "#ffcccc", fontWeight: "bold", marginBottom: "20px" }}>
//                         {error}
//                     </p>
//                 )}
//                 {weather && (
//                     <div
//                         style={{
//                             background: "rgba(255,255,255,0.95)",
//                             borderRadius: "15px",
//                             padding: "30px 20px",
//                             marginTop: "15px",
//                             boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
//                             animation: "fadeIn 0.5s ease-in-out",
//                             width:"100%"
//                         }}
//                     >
//                         <h2
//                             style={{
//                                 marginBottom: "20px",
//                                 color: "#222",
//                                 textAlign: "center",
//                                 fontSize: "1.6rem",
//                                 fontWeight: "600",
//                             }}
//                         >
//                             {weather.name}, {weather.sys.country}
//                         </h2>

//                         <table
//                             style={{
//                                 width: "100%",
//                                 borderCollapse: "collapse",
//                                 textAlign: "left",
//                                 borderRadius: "10px",
//                                 overflow: "hidden",
//                             }}
//                         >
//                             <tbody>
//                                 <tr style={{ background: "#ffffffff", borderBottom: "1px solid #ddd" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold" }}>🌡️ Temperature</td>
//                                     <td style={{ padding: "12px" }}>
//                                         {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
//                                     </td>
//                                 </tr>
//                                 <tr style={{ background: "#ffffffff", borderBottom: "1px solid #ddd" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold"  }}>🌡️ Feels Like</td>
//                                     <td style={{ padding: "12px" }}>
//                                         {Math.round(weather.main.feels_like)}°{unit === "metric" ? "C" : "F"}
//                                     </td>
//                                 </tr>
//                                 <tr style={{ background: "#f9f9f9", borderBottom: "1px solid #ddd" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold" }}>☁️ Condition</td>
//                                     <td style={{ padding: "12px", textTransform: "capitalize" }}>
//                                         {weather.weather[0].description}
//                                     </td>
//                                 </tr>
//                                 <tr style={{ background: "#ffffff", borderBottom: "1px solid #ddd" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold" }}>💧 Humidity</td>
//                                     <td style={{ padding: "12px" }}>{weather.main.humidity}%</td>
//                                 </tr>
//                                 <tr style={{ background: "#f9f9f9", borderBottom: "1px solid #ddd" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold" }}>🌬️ Wind Speed</td>
//                                     <td style={{ padding: "12px" }}>
//                                         {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
//                                     </td>
//                                 </tr>
//                                 <tr style={{ background: "#ffffff" }}>
//                                     <td style={{ padding: "12px", fontWeight: "bold" }}>📈 Pressure</td>
//                                     <td style={{ padding: "12px" }}>{weather.main.pressure} hPa</td>
//                                 </tr>
//                             </tbody>
//                         </table>

//                         <button
//                             onClick={toggleUnit}
//                             style={{
//                                 marginTop: "20px",
//                                 padding: "12px 18px",
//                                 borderRadius: "8px",
//                                 border: "none",
//                                 cursor: "pointer",
//                                 background: "#2196f3",
//                                 color: "white",
//                                 fontSize: "1rem",
//                                 fontWeight: "bold",
//                                 width: "100%",
//                                 boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
//                             }}
//                         >
//                             Switch to {unit === "metric" ? "°F" : "°C"}
//                         </button>
//                     </div>
//                 )}


//             </div>
//         </div>
//     );




// }

// export default WeatherApp;

//............................................//

import React, { useState } from "react";

const API_KEY = "ad61fa4f2c0a929ad2473bd8b27822af";

function WeatherApp() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [unit, setUnit] = useState("metric"); // metric = °C
    const [error, setError] = useState("");

    const getWeather = async ({ cityOverride } = {}) => {
        try {
            const useCity = cityOverride ?? city;

            setError("");
            if (!useCity) {
                setError("Please enter a city name");
                return;
            }

            // Always fetch in metric (Celsius, m/s)
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
                    useCity
                )}&units=metric&appid=${API_KEY}`
            );

            if (!res.ok) {
                setError("City not found!");
                setWeather(null);
                return;
            }

            const data = await res.json();
            setWeather(data);
        } catch (err) {
            setError("Error fetching weather data");
        }
    };

    // Toggle only affects temp & feels_like
    const toggleUnit = () => {
        setUnit(unit === "metric" ? "imperial" : "metric");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=80')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                fontFamily: "Segoe UI, sans-serif",
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "20px",
                    padding: "40px 30px",
                    width: "100%",
                    maxWidth: "500px",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                    backdropFilter: "blur(10px)",
                    textAlign: "center",
                }}
            >
                <h1
                    style={{
                        color: "white",
                        fontSize: "2.5rem",
                        fontWeight: "bold",
                        marginBottom: "25px",
                        textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
                    }}
                >
                    🌤️ Weather App
                </h1>


                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        marginBottom: "25px",
                    }}
                >
                    <input
                        type="text"
                        placeholder="Enter city..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") getWeather();
                        }}
                        style={{
                            flex: 1,
                            padding: "14px 18px",
                            borderRadius: "10px",
                            border: "none",
                            outline: "none",
                            fontSize: "1rem",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                        }}
                    />
                    <button
                        onClick={() => getWeather()}
                        style={{
                            padding: "14px 20px",
                            borderRadius: "10px",
                            border: "none",
                            cursor: "pointer",
                            background: "#ff9800",
                            color: "white",
                            fontSize: "1rem",
                            fontWeight: "bold",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                        }}
                    >
                        Search
                    </button>

                    {(weather || error) && (
                        <button
                            onClick={() => {
                                setCity("");
                                setWeather(null);
                                setError("");
                                setUnit("metric");
                            }}
                            style={{
                                padding: "14px 20px",
                                borderRadius: "10px",
                                border: "none",
                                cursor: "pointer",
                                background: "#f44336",
                                color: "white",
                                fontSize: "1rem",
                                fontWeight: "bold",
                                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                            }}
                        >
                            Reset
                        </button>
                    )}
                </div>


                {error && (
                    <p
                        style={{
                            color: "#ffcccc",
                            fontWeight: "bold",
                            marginBottom: "20px",
                        }}
                    >
                        {error}
                    </p>
                )}


                {weather && (
                    <div
                        style={{
                            background: "rgba(255,255,255,0.95)",
                            borderRadius: "15px",
                            padding: "30px 20px",
                            marginTop: "15px",
                            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                            animation: "fadeIn 0.5s ease-in-out",
                           
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "20px",
                                color: "#222",
                                textAlign: "center",
                                fontSize: "1.6rem",
                                fontWeight: "600",
                            }}
                        >
                            {weather.name}, {weather.sys.country}
                        </h2>

                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                textAlign: "left",
                                borderRadius: "10px",
                                overflow: "hidden",
                            }}
                        >
                            <tbody>
                                <tr
                                    style={{
                                        background: "#f9f9f9",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        🌡️ Temperature
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        {unit === "metric"
                                            ? `${Math.round(weather.main.temp)}°C`
                                            : `${Math.round((weather.main.temp * 9) / 5 + 32)}°F`}
                                    </td>
                                </tr>
                                <tr
                                    style={{
                                        background: "#ffffff",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        🌡️ Feels Like
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        {unit === "metric"
                                            ? `${Math.round(weather.main.feels_like)}°C`
                                            : `${Math.round(
                                                (weather.main.feels_like * 9) / 5 + 32
                                            )}°F`}
                                    </td>
                                </tr>
                                <tr
                                    style={{
                                        background: "#f9f9f9",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        ☁️ Condition
                                    </td>
                                    <td
                                        style={{
                                            padding: "12px",
                                            textTransform: "capitalize",
                                        }}
                                    >
                                        {weather.weather[0].description}
                                    </td>
                                </tr>
                                <tr
                                    style={{
                                        background: "#ffffff",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        💧 Humidity
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        {weather.main.humidity}%
                                    </td>
                                </tr>
                                <tr
                                    style={{
                                        background: "#f9f9f9",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        🌬️ Wind Speed
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        {weather.wind.speed} m/s
                                    </td>
                                </tr>
                                <tr style={{ background: "#ffffff" }}>
                                    <td style={{ padding: "12px", fontWeight: "bold" }}>
                                        📈 Pressure
                                    </td>
                                    <td style={{ padding: "12px" }}>
                                        {weather.main.pressure} hPa
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <button
                            onClick={toggleUnit}
                            style={{
                                marginTop: "20px",
                                padding: "12px 18px",
                                borderRadius: "8px",
                                border: "none",
                                cursor: "pointer",
                                background: "#2196f3",
                                color: "white",
                                fontSize: "1rem",
                                fontWeight: "bold",
                                width: "100%",
                                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                            }}
                        >
                            Switch to {unit === "metric" ? "°F" : "°C"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default WeatherApp;


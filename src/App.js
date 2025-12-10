import "./App.css";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import axios from "axios";
import moment, { max, min } from "moment/moment";
import { useTranslation } from "react-i18next";

const theme = createTheme({
  typography: {
    fontFamily: ["ibm", "Arial", "sans-serif"].join(","),
  },
});

function App() {
  const { t, i18n } = useTranslation();
  //==========state=====/

  const [dateAndTime, setDateAndTime] = useState("");
  const [locall, setLocall] = useState("ar");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: "", // غيّرنا الاسم لحاجة منطقية أكتر
  });
  const Dirction = locall === "en" ? "ltr" : "rtl";

  useEffect(() => {
    i18n.changeLanguage(locall);
  }, []);
  const handleLanguageClick = () => {
    if (locall === "en") {
      setLocall("ar");
      i18n.changeLanguage("ar");
    } else {
      setLocall("en");
      i18n.changeLanguage("en");
    }
  };

  useEffect(() => {
    setDateAndTime(moment().format("MMMM Do YYYY, h:mm:ss a"));
    // استخدام AbortController (الطريقة الحديثة والمفضلة في 2025)
    const controller = new AbortController();
    //=====eventHndeler======/

    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=30.033333&lon=31.233334&appid=16f9b25ea70efc32e9179d94f3b1aae4",
        {
          signal: controller.signal, // هنا بنمرر الـ signal
        }
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const iconCode = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${iconCode}@4x.png`,
        });
      })
      .catch(function (error) {
        if (axios.isCancel(error)) {
          console.log("Request canceled", error.message);
        } else {
          console.log("Error:", error.message);
        }
      });

    // Cleanup: إلغاء الطلب لو المكون اتعمل unmount
    return () => {
      controller.abort(); // ده كفاية جدًا
    };
  }, []);
  
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="sm">
          <div
            style={{
              height: "100vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: "rgb(28 52 91 / 36%)",
                color: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0px 15px 1px rgba(0,0,0,0.05)",
                width: "100%",
              }}
            >
              <div
                dir={Dirction}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="h1">{t("egypt")}</Typography>
                <Typography variant="h6">{dateAndTime} </Typography>
              </div>

              <hr
                style={{
                  width: "100%",
                  border: "1px solid white",
                  margin: "15px 0",
                  opacity: 0.6,
                }}
              />

              <div
                style={{ display: "flex", alignItems: "center" }}
                dir={Dirction}
              >
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="h1">{temp.number}°</Typography>

                    {temp.icon ? (
                      <img
                        src={temp.icon}
                        alt={temp.description}
                        style={{
                          width: "90px",
                          height: "90px",
                          marginLeft: "20px",
                          imageRendering: "crisp-edges",
                        }}
                      />
                    ) : (
                      <CloudIcon
                        style={{ fontSize: "100px", marginLeft: "20px" }}
                      />
                    )}
                  </div>

                  <Typography variant="h6">
                    {temp.description || "جاري تحميل الطقس..."}
                  </Typography>
                </div>

                <div style={{ marginLeft: "20px", textAlign: "left" }}>
                  <Typography variant="body1">
                    {t("min_temp")}: {temp.min}°
                  </Typography>
                  <Typography variant="body1">
                    {t("max_temp")}: {temp.max}°
                  </Typography>
                </div>

                <CloudIcon
                  style={{
                    fontSize: "100px",
                    marginLeft: "auto",
                    opacity: 0.7,
                  }}
                />
              </div>
              <div>
                <Button
                  dir={Dirction}
                  variant="contained"
                  onClick={handleLanguageClick}
                >
                  {locall === "en" ? "Arabic" : "انجليزى "}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const apiKey = "da4e053aaf3a3bbc3f0ba6f7e3469fed";

  // 🌤️ ICON FUNCTION
  const getIcon = (condition: string) => {
    if (condition.includes("Cloud")) return "☁️";
    if (condition.includes("Rain")) return "🌧️";
    if (condition.includes("Clear")) return "☀️";
    if (condition.includes("Snow")) return "❄️";
    return "🌤️";
  };

  // 🎨 BACKGROUND FUNCTION
  const getBackground = (condition: string) => {
    if (condition.includes("Clear")) return "#f7b733";
    if (condition.includes("Cloud")) return "#757F9A";
    if (condition.includes("Rain")) return "#005C97";
    return "#4facfe";
  };

  // 🔍 CITY WEATHER
  const getWeather = async () => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        alert(data.message);
        return;
      }

      setWeather(data);
    } catch (error) {
      alert("Error fetching weather");
    }
  };

  // 📍 LOCATION WEATHER
  const getLocationWeather = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    let location = await Location.getCurrentPositionAsync({});

    const lat = location.coords.latitude;
    const lon = location.coords.longitude;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      setWeather(data);
    } catch (error) {
      alert("Error fetching location weather");
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: weather
            ? getBackground(weather.weather[0].main)
            : "#4facfe",
        },
      ]}
    >
      <Text style={styles.title}>Weather App 🌦️</Text>

      <TextInput
        placeholder="Enter city"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={getWeather}>
        <Text style={styles.buttonText}>Get Weather</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.locButton} onPress={getLocationWeather}>
        <Text style={styles.buttonText}>📍 Use My Location</Text>
      </TouchableOpacity>

      {weather && weather.main && (
        <View style={styles.card}>
          <Text style={{ fontSize: 50 }}>
            {getIcon(weather.weather[0].main)}
          </Text>

          <Text style={styles.city}>{weather.name}</Text>
          <Text style={styles.temp}>{weather.main.temp}°C</Text>
          <Text style={styles.desc}>{weather.weather[0].main}</Text>

          <View style={styles.row}>
            <Text>💧 {weather.main.humidity}%</Text>
            <Text>🌬️ {weather.wind.speed} m/s</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    color: "white",
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#1e3c72",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  locButton: {
    backgroundColor: "#2c5364",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
  },
  temp: {
    fontSize: 40,
    marginVertical: 10,
  },
  desc: {
    fontSize: 18,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    gap: 20,
  },
});
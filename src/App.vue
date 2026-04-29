<template>
  <div :class="backgroundClass" class="app-wrapper">
    <NavBar />
    <router-view
      :weather="weather"
      :fetchWeather="fetchWeather"
      :saveLocation="saveLocation"
      :savedLocations="savedLocations"
      :removeLocation="removeLocation"
    />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'

export default {
  components: { NavBar },
  data() {
    return {
      weather: null,
      savedLocations: JSON.parse(localStorage.getItem('locations')) || [],
    }
  },
  computed: {
    backgroundClass() {
      if (!this.weather) return 'default-bg'
      const condition = this.weather.current?.condition?.text?.toLowerCase() || ''
      const isDay = this.weather.current?.is_day === 1

      if (condition.includes('rain')) return 'rain-bg'
      if (condition.includes('clear') && isDay) return 'clear-bg'
      if (condition.includes('clear') && !isDay) return 'night-bg'
      if (condition.includes('sunny') || condition.includes('warm')) return 'warm-bg'
      if (condition.includes('snow') || condition.includes('cold')) return 'cold-bg'
      return 'default-bg'
    },
  },

  methods: {
    async fetchWeather(city) {
      const key = '7e45c2e9c910446d83d11024262904'
      const url = `https://corsproxy.io/?https://api.weatherapi.com/v1/forecast.json?key=${key}&q=${city}&days=3&aqi=no&alerts=no`
      const res = await fetch(url)
      this.weather = await res.json()
    },
    saveLocation(city) {
      if (!this.savedLocations.includes(city)) {
        this.savedLocations.push(city)
        localStorage.setItem('locations', JSON.stringify(this.savedLocations))
      }
    },
    removeLocation(city) {
      this.savedLocations = this.savedLocations.filter((c) => c !== city)
      localStorage.setItem('locations', JSON.stringify(this.savedLocations))
    },
  },
}
</script>

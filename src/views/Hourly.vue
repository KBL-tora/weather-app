<template>
  <div class="hourly">
    <h1>Hourly Forecast</h1>

    <p v-if="!weather">Search for a city to view hourly data.</p>

    <Line v-else :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Line } from 'vue-chartjs'
import {
  Chart,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from 'chart.js'

Chart.register(LineElement, PointElement, CategoryScale, LinearScale, Legend, Tooltip)

export default {
  props: ['weather'],
  components: { Line },

  computed: {
    chartData() {
      const hours = this.weather.forecast.forecastday[0].hour

      return {
        labels: hours.map((h) => h.time.split(' ')[1]),
        datasets: [
          {
            label: 'Temperature (°F)',
            data: hours.map((h) => h.temp_f),
            borderColor: '#ff4d4d',
            backgroundColor: 'rgba(255, 77, 77, 0.3)',
            tension: 0.3,
          },
          {
            label: 'Rain (in)',
            data: hours.map((h) => h.precip_in),
            borderColor: '#4d79ff',
            backgroundColor: 'rgba(77, 121, 255, 0.3)',
            tension: 0.3,
          },
        ],
      }
    },

    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true },
        },
      }
    },
  },
}
</script>

<style>
.hourly {
  padding: 1rem;
  height: 70vh;
}
</style>

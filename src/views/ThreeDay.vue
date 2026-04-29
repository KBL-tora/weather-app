<template>
  <div class="forecast">
    <h1>3 Day Forecast</h1>

    <p v-if="!weather">Search for a city to view the forecast.</p>

    <table v-else>
      <thead>
        <tr>
          <th>Date</th>
          <th>Condition</th>
          <th>High (°F)</th>
          <th>Low (°F)</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="day in weather.forecast.forecastday" :key="day.date">
          <td>{{ day.date }}</td>
          <td>{{ day.day.condition.text }}</td>
          <td>{{ day.day.maxtemp_f }}</td>
          <td>{{ day.day.mintemp_f }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: ['weather'],
}
</script>

<style>
.forecast {
  padding: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

th,
td {
  padding: 0.75rem;
  border-bottom: 1px solid #ddd;
}

th {
  background: rgba(255, 255, 255, 0.2);
}
</style>

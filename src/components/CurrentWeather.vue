<template>
  <div>
    <h2>{{ weather.location.name }}</h2>
    <p>{{ weather.current.condition.text }}</p>
    <p>High: {{ weather.forecast.forecastday[0].day.maxtemp_f }}°F</p>
    <p>Low: {{ weather.forecast.forecastday[0].day.mintemp_f }}°F</p>
    <button @click="$emit('save', weather.location.name)">Save Location</button>
  </div>
</template>

<script>
export default { props: ['weather'] }
</script>

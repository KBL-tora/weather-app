<template>
  <div class="home">
    <SearchBar @search-location="fetchWeather" />
    <SavedLocations :locations="savedLocations" @select="fetchWeather" @remove="removeLocation" />
    <CurrentWeather v-if="weather" :weather="weather" @save="saveLocation" />
  </div>
</template>

<script>
import SearchBar from '../components/SearchBar.vue'
import SavedLocations from '../components/SavedLocations.vue'
import CurrentWeather from '../components/CurrentWeather.vue'

export default {
  props: ['weather', 'fetchWeather', 'saveLocation', 'savedLocations', 'removeLocation'],
  components: { SearchBar, SavedLocations, CurrentWeather },
}
</script>

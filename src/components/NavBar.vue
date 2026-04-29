<template>
  <nav class="text-center mb-6">
    <router-link to="/">Today</router-link>
    <router-link to="/hourly">Hourly</router-link>
    <router-link to="/forecast">3 Day Forecast</router-link>
  </nav>
</template>

<script>
export default {
  name: 'NavBar',
}
</script>

<style>
nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

nav a {
  color: #333;
  text-decoration: none;
  font-weight: 600;
}

nav a.router-link-active {
  border-bottom: 2px solid #333;
}
</style>

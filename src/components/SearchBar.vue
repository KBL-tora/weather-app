<template>
  <div class="search">
    <input v-model="query" @keyup.enter="search" placeholder="Search for a city..." />
    <button @click="search">Search</button>
  </div>
</template>

<script>
export default {
  data() {
    return { query: '' }
  },
  methods: {
    search() {
      if (!this.query) return
      this.$emit('search-location', this.query)
      this.query = ''
    },
  },
}
</script>

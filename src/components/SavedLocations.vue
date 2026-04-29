<template>
  <ul>
    <li v-for="city in locations" :key="city">
      <button @click="$emit('select', city)">{{ city }}</button>
      <button @click="$emit('remove', city)">X</button>
    </li>
  </ul>
</template>

<script>
export default { props: ['locations'] }
</script>

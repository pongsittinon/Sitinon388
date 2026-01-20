<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const msg = ref('')
onMounted(async () => {
  const res = await axios.get(import.meta.env.VITE_API_URL + '/api/demo')
  msg.value = res.data.message
})
</script>

<template>
  <div>{{ msg }}</div>
</template>

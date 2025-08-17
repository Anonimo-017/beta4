<template>
  <div class="encabezado">
  <CompEncabezado />
  </div>
  <br>
      <router-view />  
    

  <br>
    <PieDePag />

</template>

<script>
//import Home from './components/Home.vue';
import CompEncabezado from './components/General/CompEncabezado.vue';
import PieDePag from './components/General/PieDePag.vue';

export default {
  name: 'App',
  components: {
    CompEncabezado,
    //Home,
    PieDePag,

  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

</style>

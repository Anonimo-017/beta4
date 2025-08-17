<template>
  <div class="encabezado">
    <ul class="nav nav-underline">
      <li class="nav-item">
        <router-link class="nav-link active" to="/">
          Próximos estrenos
        </router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/marvel">
          Marvel
        </router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/dcstudios">
          DC Studios
        </router-link>
      </li>
      <li class="nav-item">
        <router-link class="nav-link" to="/anime">
          Anime
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'CompEncabezado',
  // props: {  // Eliminar si no se usa
  //   msg: String
  // }
};
</script>

<style scoped>
.encabezado {
  width: 100%;
  height: auto; /* Altura automática */
  background-color: chartreuse;
  margin: auto;
  display: flex; /* Convertir en contenedor Flexbox */
  align-items: center; /* Centrar verticalmente */
  justify-content: center; /* Centrar horizontalmente */
}
</style>
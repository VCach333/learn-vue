const { createApp, ref } = Vue

createApp({
    setup() {

        const name = ref('Vladmir')

        return {
            name
        }
    }
}).mount('#app')
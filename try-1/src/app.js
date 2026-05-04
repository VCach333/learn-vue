const { createApp } = Vue

createApp({
    data() {

        return {
            input_name: ''
        }
    },
    methods: {
        submitForm(e) {
            e.preventDefault()
            alert('Ola, ' + this.input_name)
        }
    }
}).mount('#app')
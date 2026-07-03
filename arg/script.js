Vue.createApp({
    data(){
        return{
            message:"こんにちは"
        };
    },
    methods:{ /*{
        greet(name){
            alert('こんにちは、${name}さん');
        }
    }*/
    methods:{
        showMessage(text){
            alert(text);
        }
    }
    }
}).mount("#app");
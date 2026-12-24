function throttle(fn , delay){
    let waiting=false;
    return function(...args){
        if(waiting) return ;
        fn(...args);
        waiting=true;
        setTimeout(()=>{
            waiting=false;
        },delay);
    }
}

module.exports=throttle;
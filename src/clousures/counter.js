function createCounter(){
    let count=0;
    return{
        increment(){
            count++;
            return count;
        },
        getCount(){
            return count;
        }
    }
}
module.exports=createCounter;
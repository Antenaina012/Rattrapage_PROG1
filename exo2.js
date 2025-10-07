function TrouverImpair(array) {
    for (i = 0 ; i <= array.length; i ++) {
        let element = array[i];
        function IsImpair(Number) {
            
            if (Number % 2 != 0){

                IsImpair(accumulateur) == true ;
            }

        }
        if (array[i] == array[i+1]) {

            let accumulateur = i += 1 ;

                if (IsImpair(accumulateur) == true) {

                    return element 
                }
        }else if (array[i] != array[i+1]){
            return element ;
        }
        else if (array.length == 1) {
            return element ;
        }
    }
    
}
console.log(TrouverImpair([0,1,0,0]));

document.querySelector(".changeTheme").addEventListener('click', function(e){
    
        e.preventDefault();
        const body=document.body

        if(body.classList.contains('darkThemeClass')){
            body.classList.remove('darkThemeClass')
            body.classList.add('lightThemeClass')
        }
        else{
            body.classList.remove('lightThemeClass')
            body.classList.add('darkThemeClass')
        }

})


// themeChange.addEventListener('click', (e)=>{
//     const body=document.getElementsByTagName("body")
//     e.preventDefault();

//     if(body.classList.contains('darkThemeClass')){
//         body.classList.add('lightThemeClass')
//         console.log("work")
//     }else{
//         body.classList.add('darkThemeClass')
//         console.log("didnt work")
//     }
// })
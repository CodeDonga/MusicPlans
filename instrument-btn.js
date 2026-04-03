const botones = document.querySelectorAll('.btn-instrument')

botones.forEach(function(boton) {
  boton.addEventListener('click', function(){ //un evento de click a cada boton

    botones.forEach(function(b) {
      
      b.classList.remove('selected')

    })

    boton.classList.add('selected')

  }) 
})





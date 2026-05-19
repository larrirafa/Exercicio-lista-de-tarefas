$(document).ready(function(){
    
    $('#campo-de-envio').click(function(){
        console.log($('h1').text())
    })
    
    $('form').on('submit', function(e){
        e.preventDefault()
        const item = $('#campo-de-envio').val();
        const li = $('<li>' + item + '</li>');
        
        li.click(function(){
            $(this).css('text-decoration', 'line-through')
        })
        
        $('ul').append(li);
        
        
    })
})

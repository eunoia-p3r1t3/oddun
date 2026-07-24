(function(){
    'use strict'
    console.log('reading js')

        const hamburger = document.querySelector('#hamburger');
        const menu = document.querySelector('.menu ul');

        hamburger.addEventListener('click', function() {
            if (menu.classList.contains('hidden')) {
                menu.className = 'showing';
            } else {
                menu.className = 'hidden';
            }

        });
})();
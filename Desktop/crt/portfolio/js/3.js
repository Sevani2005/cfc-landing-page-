let para = document.getElementsByTagName("p");

para[0].innerHTML = '<b>this is an header</b>';
para[1].textContent = '<b>this is an para</b>';

para[2].style.color = 'red';
para[4].style.backgroundColor = 'blue';
para[4].style.color = 'white';

para[5].classList.add('pa1');
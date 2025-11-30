const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
  xhr.response;

}); //When the response comes back, run this function,load means the response has loaded

xhr.open('GET', 'https://supersimplebackend.dev/hello'); //open means prepare the request don't send just set it up
xhr.send();
xhr.response //asynchronous code
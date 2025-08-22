const xhr = new XMLHttpRequest()

xhr.addEventListener('load', () => {
  if (xhr.status === 200) {
    console.log('Response received:', xhr.response);
  } else {
    console.error('Error fetching data:', xhr.status, xhr.statusText);
  } 
});

xhr.open('GET', 'https://supersimplebackend.dev');
xhr.send();
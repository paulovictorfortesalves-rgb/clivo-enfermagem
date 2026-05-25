const apiKey = 'AIzaSyC2mdTn35K3R0tvzffvXs7lOH9iUP5Zevg';

fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)
.then(r => r.json().then(j => {
  console.log('Available models:');
  const models = j.models || [];
  models.forEach(m => console.log(m.name));
}))
.catch(console.error);

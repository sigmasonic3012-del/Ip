const apis = ['https://api.ipify.org?format=json', 'https://ipapi.co/json/'];
const randomApi = apis[Math.floor(Math.random() * apis.length)];
const response = await fetch(randomApi);

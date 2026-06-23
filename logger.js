const axios = require('axios');
const https = require('https');
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYW5vamdvdWRvLjIzLmNzZEBhbml0cy5lZHUuaW4iLCJleHAiOjE3ODIxOTg1NDgsImlhdCI6MTc4MjE5NzY0OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImFhZGVlODY4LTk4YmYtNGU4NS05ZTlkLTdiMDg5OTY5MTNlOSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1hbm9qIGdvdWRvIiwic3ViIjoiMTMwYmQzZWYtNzQxZi00MTQzLWJjNjYtYWU2ZDczYWM2NjM4In0sImVtYWlsIjoibWFub2pnb3Vkby4yMy5jc2RAYW5pdHMuZWR1LmluIiwibmFtZSI6Im1hbm9qIGdvdWRvIiwicm9sbE5vIjoiYTIzMTI2NTUxMTY0IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiMTMwYmQzZWYtNzQxZi00MTQzLWJjNjYtYWU2ZDczYWM2NjM4IiwiY2xpZW50U2VjcmV0IjoieFdTaHltWG1Kd1RuVmdDbiJ9.Ngz_VegC51AfaN4hJLGI00qQEsnnyCm76O2F-lSpJsQ";
async function Log(stack, level, packageName, message){
  try{
    const response = await axios.post("http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package:packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type':'application/json'
        }
      }
    );
    console.log("Login sent sucessfully:",response.data);
  }catch(error){
    console.error(error.response?.data || error.message);
  }
}
module.exports = Log;
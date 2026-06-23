const log = require('./logger.js');
async function main(){
    await log(
        "frontend",
        "info",
        "component",
        "Login page loaded sucessfully"
    );
    await log(
        "frontend",
        "error",
        "hook",
        "recived string, expected bool"
    );
}
main();
let browser = "chrome";

function checkBrowserVersion(cb1) {
    setTimeout(() => {
        cb1("chrome");

    }, 2000);

}

function logBrowserVersion(version) {
    console.log("Browser version using callback:", version);


}
checkBrowserVersion(logBrowserVersion);
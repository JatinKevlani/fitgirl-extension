(async function () {

    // FETCH LINKS FROM PAGE

    const links = [];

    document
    .querySelectorAll("#plaintext ul li a")
    .forEach(a => {

        links.push(a.href);

    });

    console.log("Found Links:", links.length);

    // SEND TO BACKGROUND

    chrome.runtime.sendMessage({
        action: "downloadLinks",
        links
    });

})();

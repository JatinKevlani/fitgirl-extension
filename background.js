chrome.runtime.onMessage.addListener(
async (msg) => {

    if (msg.action !== "downloadLinks")
        return;

    for (const link of msg.links) {

        try {

            console.log("Opening:", link);

            // FETCH PAGE

            const response = await fetch(link);

            const html = await response.text();

            // EXTRACT DOWNLOAD URL

            const dlMatch =
                html.match(
                    /window\.open\("([^"]+)"/
                );

            if (!dlMatch) {

                console.log("No final URL");
                continue;
            }

            const finalUrl = dlMatch[1];

            // EXTRACT POST ENDPOINT

            const postMatch =
                html.match(
                    /fetch\('([^']+)'/
                );

            // SEND POST REQUEST
            // IMPORTANT FOR SPEED

            if (postMatch) {

                const postUrl =
                    "https://fuckingfast.co" +
                    postMatch[1];

                console.log(
                    "Sending POST:",
                    postUrl
                );

                await fetch(postUrl, {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    }
                });
            }

            // FILENAME

            let fileName = "file.rar";

            if (link.includes("#")) {

                fileName =
                    decodeURIComponent(
                        link.split("#")[1]
                    );
            }

            console.log(
                "Downloading:",
                fileName
            );

            // START DOWNLOAD

            chrome.downloads.download({

                url: finalUrl,

                filename: fileName,

                saveAs: false

            });

        } catch (err) {

            console.log(err);

        }
    }

});

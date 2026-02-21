document.addEventListener("DOMContentLoaded", () => {

    const posButton = document.getElementById("simulate-pos");
    const drawerButton = document.getElementById("simulate-drawer");

    // Simulate POS Event
    posButton.addEventListener("click", async () => {
        try {
            const result = await sendPosEvent();
            addLog("POS Drawer Open Command Issued");
            console.log(result);
        } catch (error) {
            addAlert("Error connecting to backend");
            console.error(error);
        }
    });

    // Simulate Drawer Open
    drawerButton.addEventListener("click", async () => {
        try {
            const result = await sendDrawerOpen();

            addLog("Drawer Physically Opened");

            if (result.anomaly) {
                updateDrawerStatus(true, true);
            } else {
                updateDrawerStatus(true, false);
            }

            // Auto-close drawer after 2 seconds (for demo realism)
            setTimeout(() => {
                updateDrawerStatus(false);
            }, 2000);

            console.log(result);

        } catch (error) {
            addAlert("Error connecting to backend");
            console.error(error);
        }
    });

});
const calculateBtn = document.getElementById("calculateBtn");

if (calculateBtn) {

    calculateBtn.addEventListener("click", function () {

        const area = parseFloat(document.getElementById("area").value);

        const type = document.getElementById("projectType").value;

        const result = document.getElementById("estimate");

        if (isNaN(area) || area <= 0) {
            result.innerHTML = "Please enter a valid area.";
            return;
        }

        let rate = 0;

        switch (type) {

            case "interior":
                rate = 1500;
                break;

            case "architecture":
                rate = 1000;
                break;

            case "exterior":
                rate = 1200;
                break;

            case "turnkey":
                rate = 2500;
                break;

            default:
                rate = 0;
        }

        const total = area * rate;

        result.innerHTML =
            "Estimated Cost: ₹" + total.toLocaleString("en-IN");

    });

}
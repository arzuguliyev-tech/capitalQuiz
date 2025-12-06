const alertBox = document.getElementById("alert-box");

if(!alertBox.classList.contains("d-none"))
    {
        setTimeout(() => {
            alertBox.classList.add("d-none");
        }, 1000);
    }
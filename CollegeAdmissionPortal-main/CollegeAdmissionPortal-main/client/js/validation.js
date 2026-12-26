function validateStep(step) {

    let valid = true;

    // Remove previous errors
    document.querySelectorAll(".is-invalid").forEach(field => {
        field.classList.remove("is-invalid");
    });

    // Validate only text/select/textarea fields
    const fields = document.querySelectorAll(
        "#stepContainer input, #stepContainer select, #stepContainer textarea"
    );

    fields.forEach(field => {

        // Skip file, checkbox and radio
        if (
            field.type === "file" ||
            field.type === "checkbox" ||
            field.type === "radio"
        ) {
            return;
        }

        if (field.value.trim() === "") {

            field.classList.add("is-invalid");
            valid = false;

        }

    });

    // STEP 1
    if (step === 1) {

        const gender = document.getElementById("gender");

        if (gender.value === "") {

            gender.classList.add("is-invalid");

            valid = false;

        }

    }

    // STEP 2
    if (step === 2) {

        const studentMobile = document.getElementById("studentMobile");
        const parentMobile = document.getElementById("parentMobile");
        const email = document.getElementById("email");
        const aadhaar = document.getElementById("aadhaar");

        if (!/^[0-9]{10}$/.test(studentMobile.value)) {

            studentMobile.classList.add("is-invalid");

            valid = false;

        }

        if (!/^[0-9]{10}$/.test(parentMobile.value)) {

            parentMobile.classList.add("is-invalid");

            valid = false;

        }

        if (!/^\S+@\S+\.\S+$/.test(email.value)) {

            email.classList.add("is-invalid");

            valid = false;

        }

        if (!/^[0-9]{12}$/.test(aadhaar.value)) {

            aadhaar.classList.add("is-invalid");

            valid = false;

        }

    }

    // STEP 3
    if (step === 3) {

        const percentage = document.getElementById("percentage");

        if (percentage.value < 0 || percentage.value > 100) {

            percentage.classList.add("is-invalid");

            valid = false;

        }

    }

    // STEP 4
    if (step === 4) {

        const income = document.getElementById("income");

        if (income.value <= 0) {

            income.classList.add("is-invalid");

            valid = false;

        }

    }

    // STEP 5
    if (step === 5) {

        if (!localStorage.getItem("studentPhoto")) {

            alert("Please upload Student Photo.");

            valid = false;

        }

    }

    // STEP 6
    if (step === 6) {

        const confirm = document.getElementById("confirm");

        if (!confirm.checked) {

            alert("Please confirm that all information entered is correct.");

            valid = false;

        }

    }

    return valid;

}
console.log("navigation.js loaded");
document.addEventListener("click", async function (e) {
    console.log("Clicked:", e.target);

    // ==========================
    // NEXT / SUBMIT BUTTON
    // ==========================
    if (e.target.id === "nextBtn") {

        // Validate Current Step
        if (!validateStep(currentStep)) {
            return;
        }
document.querySelectorAll("#stepContainer input, #stepContainer select, #stepContainer textarea")
.forEach(field => {

    if (field.type !== "file") {

        saveField(field.id, field.value);

    }

});
        // Move to Next Step
        if (currentStep < 6) {

            currentStep++;
            loadStep(currentStep);

        }

        // ==========================
        // FINAL SUBMIT
        // ==========================
        else {

    console.log("FINAL SUBMIT STARTED");

    const confirmBox = document.getElementById("confirm");

            if (!confirmBox.checked) {

                alert("Please confirm that all the information is correct.");

                return;

            }

            try {

                // Disable Submit Button
                document.getElementById("nextBtn").disabled = true;
                document.getElementById("nextBtn").innerHTML = "Submitting...";

                // Save Student
                const result = await saveStudent();

                if (result.success) {

                    alert(
                        "🎉 Application Submitted Successfully!\n\n" +
                        "Application No : " + result.application_no
                    );

                    // Clear Local Storage
                    localStorage.removeItem("sjcetAdmissionForm");
                    localStorage.removeItem("studentPhoto");

                    // Reset Wizard
                    currentStep = 1;

                    // Redirect Home
                    window.location.href = "../index.html";

                } else {

                    alert(result.message);

                }

            } catch (error) {

                console.error(error);

                alert("Unable to connect to the server.");

            } finally {

                document.getElementById("nextBtn").disabled = false;
                document.getElementById("nextBtn").innerHTML = "Submit";

            }

        }

    }

    // ==========================
    // PREVIOUS BUTTON
    // ==========================
    if (e.target.id === "previousBtn") {

        if (currentStep > 1) {

            currentStep--;

            loadStep(currentStep);

        }

    }

});


// ==========================
// PHOTO UPLOAD
// ==========================
document.addEventListener("change", function (e) {

    if (e.target.id === "studentPhoto") {

        const file = e.target.files[0];

        if (!file) return;

        // Maximum 2 MB
        if (file.size > 2 * 1024 * 1024) {

            alert("Photo size should be less than 2 MB.");

            e.target.value = "";

            return;

        }

        const reader = new FileReader();

        reader.onload = function (event) {

            const imageData = event.target.result;

            if (document.getElementById("photoPreview")) {
                document.getElementById("photoPreview").src = imageData;
            }

            localStorage.setItem("studentPhoto", imageData);

        };

        reader.readAsDataURL(file);

    }

});
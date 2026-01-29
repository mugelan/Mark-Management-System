function confirmDelete(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        window.location.href = "/delete/" + id;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    console.log("App loaded");
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
});

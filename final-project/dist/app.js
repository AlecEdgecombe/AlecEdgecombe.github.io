"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const storageKey = "campus-connect-students";
    const form = document.getElementById("student-form");
    const personalFieldset = document.getElementById("personal-fieldset");
    const academicFieldset = document.getElementById("academic-fieldset");
    const profileFieldset = document.getElementById("profile-fieldset");
    const firstNameLabel = document.getElementById("first-name-label");
    const lastNameLabel = document.querySelector('label[for="last-name"]');
    const firstNameInput = document.getElementById("first-name");
    const lastNameInput = document.getElementById("last-name");
    const emailInput = document.getElementById("email");
    const programSelect = document.getElementById("program");
    const classYearSelect = document.getElementById("class-year");
    const gpaInput = document.getElementById("gpa");
    const skillsInput = document.getElementById("skills");
    const bioTextArea = document.getElementById("bio");
    const photoUrlInput = document.getElementById("photo-url");
    const bioCount = document.getElementById("bio-count");
    const searchInput = document.getElementById("search-input");
    const programFilter = document.getElementById("program-filter");
    const sortSelect = document.getElementById("sort-select");
    const directory = document.getElementById("directory");
    const saveButton = document.getElementById("save-button");
    const resetButton = document.getElementById("reset-button");
    const formMessage = document.getElementById("form-message");
    const firstNameError = document.getElementById("first-name-error");
    const lastNameError = document.getElementById("last-name-error");
    form.noValidate = true;
    function loadStudents() {
        const savedStudents = localStorage.getItem(storageKey);
        if (savedStudents === null) {
            return seedStudents;
        }
        try {
            const parsedStudents = JSON.parse(savedStudents);
            if (Array.isArray(parsedStudents)) {
                return parsedStudents;
            }
        }
        catch (error) {
            console.warn("Saved student data could not be loaded.", error);
        }
        return seedStudents;
    }
    const repository = new StudentRepository(loadStudents());
    let nextId = repository
        .getAllStudents()
        .reduce((highestId, student) => Math.max(highestId, student.id), 0) + 1;
    const classYearOrder = {
        Freshman: 1,
        Sophomore: 2,
        Junior: 3,
        Senior: 4
    };
    function saveStudents() {
        localStorage.setItem(storageKey, JSON.stringify(repository.getAllStudents()));
    }
    function showFormMessage(message, messageType) {
        formMessage.textContent = message;
        formMessage.classList.remove("hidden", "border-emerald-300", "bg-emerald-50", "text-emerald-900", "border-red-300", "bg-red-50", "text-red-900");
        if (messageType === "success") {
            formMessage.classList.add("border-emerald-300", "bg-emerald-50", "text-emerald-900");
        }
        else {
            formMessage.classList.add("border-red-300", "bg-red-50", "text-red-900");
        }
    }
    function hideFormMessage() {
        formMessage.classList.add("hidden");
        formMessage.textContent = "";
    }
    function setNameValidation(input, label, errorMessage, isValid) {
        input.classList.toggle("field-invalid", !isValid);
        label.classList.toggle("text-red-800", !isValid);
        errorMessage.classList.toggle("hidden", isValid);
        input.setAttribute("aria-invalid", String(!isValid));
    }
    function clearValidation() {
        setNameValidation(firstNameInput, firstNameLabel, firstNameError, true);
        setNameValidation(lastNameInput, lastNameLabel, lastNameError, true);
    }
    function validateForm() {
        const firstNameIsValid = firstNameInput.value.trim().length > 0;
        const lastNameIsValid = lastNameInput.value.trim().length > 0;
        setNameValidation(firstNameInput, firstNameLabel, firstNameError, firstNameIsValid);
        setNameValidation(lastNameInput, lastNameLabel, lastNameError, lastNameIsValid);
        if (!firstNameIsValid) {
            showFormMessage("Please correct the marked field before saving.", "error");
            firstNameInput.focus();
            return false;
        }
        if (!lastNameIsValid) {
            showFormMessage("Please correct the marked field before saving.", "error");
            lastNameInput.focus();
            return false;
        }
        if (emailInput.value.trim() === "" ||
            !emailInput.validity.valid) {
            showFormMessage("Please enter a valid student email address.", "error");
            emailInput.focus();
            return false;
        }
        if (programSelect.value === "") {
            showFormMessage("Please select an academic program.", "error");
            programSelect.focus();
            return false;
        }
        if (classYearSelect.value === "") {
            showFormMessage("Please select a class year.", "error");
            classYearSelect.focus();
            return false;
        }
        if (bioTextArea.value.trim() === "") {
            showFormMessage("Please enter a short student biography.", "error");
            bioTextArea.focus();
            return false;
        }
        if (gpaInput.value !== "") {
            const gpa = Number(gpaInput.value);
            if (Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
                showFormMessage("GPA must be a number between 0.0 and 4.0.", "error");
                gpaInput.focus();
                return false;
            }
        }
        return true;
    }
    function getFilteredAndSortedStudents() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedProgram = programFilter.value;
        const matchingStudents = repository.findStudents((student) => {
            const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
            const matchingSkill = student.skills.some((skill) => skill.toLowerCase().includes(searchTerm));
            const matchesSearch = searchTerm === "" ||
                fullName.includes(searchTerm) ||
                matchingSkill;
            const matchesProgram = selectedProgram === "All" ||
                student.program === selectedProgram;
            return matchesSearch && matchesProgram;
        });
        switch (sortSelect.value) {
            case "name-ascending":
                matchingStudents.sort((firstStudent, secondStudent) => `${firstStudent.lastName} ${firstStudent.firstName}`.localeCompare(`${secondStudent.lastName} ${secondStudent.firstName}`));
                break;
            case "name-descending":
                matchingStudents.sort((firstStudent, secondStudent) => `${secondStudent.lastName} ${secondStudent.firstName}`.localeCompare(`${firstStudent.lastName} ${firstStudent.firstName}`));
                break;
            case "year-ascending":
                matchingStudents.sort((firstStudent, secondStudent) => classYearOrder[firstStudent.year] -
                    classYearOrder[secondStudent.year]);
                break;
            case "year-descending":
                matchingStudents.sort((firstStudent, secondStudent) => classYearOrder[secondStudent.year] -
                    classYearOrder[firstStudent.year]);
                break;
        }
        return matchingStudents;
    }
    function refreshDirectory() {
        const allStudents = repository.getAllStudents();
        const visibleStudents = getFilteredAndSortedStudents();
        renderDirectory(visibleStudents);
        updateResultCount(visibleStudents.length, allStudents.length);
    }
    function refreshApplication() {
        refreshDirectory();
        populateSkillSuggestions(repository.getAllStudents());
    }
    function updateBioCount() {
        bioCount.textContent =
            `${bioTextArea.value.length} / 300 characters`;
    }
    function setFormDisabled(isDisabled) {
        personalFieldset.disabled = isDisabled;
        academicFieldset.disabled = isDisabled;
        profileFieldset.disabled = isDisabled;
        saveButton.disabled = isDisabled;
    }
    resetButton.addEventListener("click", hideFormMessage);
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        hideFormMessage();
        if (!validateForm()) {
            return;
        }
        setFormDisabled(true);
        const skills = skillsInput.value
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill.length > 0);
        const newStudent = {
            id: nextId,
            firstName: firstNameInput.value.trim(),
            lastName: lastNameInput.value.trim(),
            program: programSelect.value,
            year: classYearSelect.value,
            email: emailInput.value.trim(),
            bio: bioTextArea.value.trim(),
            skills,
            gpa: gpaInput.value === ""
                ? undefined
                : Number(gpaInput.value),
            photoUrl: photoUrlInput.value.trim() === ""
                ? undefined
                : photoUrlInput.value.trim()
        };
        repository.addStudent(newStudent);
        nextId += 1;
        saveStudents();
        refreshApplication();
        form.reset();
        clearValidation();
        updateBioCount();
        setFormDisabled(false);
        showFormMessage(`${newStudent.firstName} ${newStudent.lastName} was added successfully.`, "success");
    });
    form.addEventListener("reset", () => {
        window.setTimeout(() => {
            clearValidation();
            updateBioCount();
        }, 0);
    });
    firstNameInput.addEventListener("input", () => {
        if (firstNameInput.value.trim() !== "") {
            setNameValidation(firstNameInput, firstNameLabel, firstNameError, true);
        }
    });
    lastNameInput.addEventListener("input", () => {
        if (lastNameInput.value.trim() !== "") {
            setNameValidation(lastNameInput, lastNameLabel, lastNameError, true);
        }
    });
    bioTextArea.addEventListener("input", updateBioCount);
    searchInput.addEventListener("input", refreshDirectory);
    programFilter.addEventListener("change", refreshDirectory);
    sortSelect.addEventListener("change", refreshDirectory);
    directory.addEventListener("click", (event) => {
        const clickedElement = event.target;
        const deleteButton = clickedElement.closest(".delete-button");
        if (deleteButton === null) {
            return;
        }
        const studentId = Number(deleteButton.dataset.studentId);
        const studentToDelete = repository
            .getAllStudents()
            .find((student) => student.id === studentId);
        if (studentToDelete === undefined) {
            return;
        }
        const shouldDelete = window.confirm(`Delete ${studentToDelete.firstName} ${studentToDelete.lastName}?`);
        if (!shouldDelete) {
            return;
        }
        const studentWasRemoved = repository.removeStudent(studentId);
        if (studentWasRemoved) {
            saveStudents();
            refreshApplication();
        }
    });
    document.addEventListener("keydown", (event) => {
        const activeElement = document.activeElement;
        const activeTag = activeElement?.tagName.toLowerCase();
        const isTyping = activeTag === "input" ||
            activeTag === "textarea" ||
            activeTag === "select" ||
            activeElement?.isContentEditable === true;
        if (event.key === "/" &&
            !isTyping &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey) {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });
    updateBioCount();
    refreshApplication();
});

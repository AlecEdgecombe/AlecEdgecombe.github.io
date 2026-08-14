document.addEventListener("DOMContentLoaded", (): void => {
    const storageKey = "campus-connect-students";
  
    const form = document.getElementById(
      "student-form"
    ) as HTMLFormElement;
  
    const personalFieldset = document.getElementById(
      "personal-fieldset"
    ) as HTMLFieldSetElement;
  
    const academicFieldset = document.getElementById(
      "academic-fieldset"
    ) as HTMLFieldSetElement;
  
    const profileFieldset = document.getElementById(
      "profile-fieldset"
    ) as HTMLFieldSetElement;
  
    const firstNameLabel = document.getElementById(
      "first-name-label"
    ) as HTMLLabelElement;
  
    const lastNameLabel = document.querySelector(
      'label[for="last-name"]'
    ) as HTMLLabelElement;
  
    const firstNameInput = document.getElementById(
      "first-name"
    ) as HTMLInputElement;
  
    const lastNameInput = document.getElementById(
      "last-name"
    ) as HTMLInputElement;
  
    const emailInput = document.getElementById(
      "email"
    ) as HTMLInputElement;
  
    const programSelect = document.getElementById(
      "program"
    ) as HTMLSelectElement;
  
    const classYearSelect = document.getElementById(
      "class-year"
    ) as HTMLSelectElement;
  
    const gpaInput = document.getElementById(
      "gpa"
    ) as HTMLInputElement;
  
    const skillsInput = document.getElementById(
      "skills"
    ) as HTMLInputElement;
  
    const bioTextArea = document.getElementById(
      "bio"
    ) as HTMLTextAreaElement;
  
    const photoUrlInput = document.getElementById(
      "photo-url"
    ) as HTMLInputElement;
  
    const bioCount = document.getElementById(
      "bio-count"
    ) as HTMLOutputElement;
  
    const searchInput = document.getElementById(
      "search-input"
    ) as HTMLInputElement;
  
    const programFilter = document.getElementById(
      "program-filter"
    ) as HTMLSelectElement;
  
    const sortSelect = document.getElementById(
      "sort-select"
    ) as HTMLSelectElement;
  
    const directory = document.getElementById(
      "directory"
    ) as HTMLElement;
  
    const saveButton = document.getElementById(
      "save-button"
    ) as HTMLButtonElement;

    const resetButton = document.getElementById(
        "reset-button"
      ) as HTMLButtonElement;
  
    const formMessage = document.getElementById(
      "form-message"
    ) as HTMLElement;
  
    const firstNameError = document.getElementById(
      "first-name-error"
    ) as HTMLElement;
  
    const lastNameError = document.getElementById(
      "last-name-error"
    ) as HTMLElement;
  
    form.noValidate = true;
  
    function loadStudents(): Student[] {
      const savedStudents = localStorage.getItem(storageKey);
  
      if (savedStudents === null) {
        return seedStudents;
      }
  
      try {
        const parsedStudents = JSON.parse(savedStudents) as Student[];
  
        if (Array.isArray(parsedStudents)) {
          return parsedStudents;
        }
      } catch (error: unknown) {
        console.warn("Saved student data could not be loaded.", error);
      }
  
      return seedStudents;
    }
  
    const repository = new StudentRepository(loadStudents());
  
    let nextId =
      repository
        .getAllStudents()
        .reduce(
          (highestId: number, student: Student): number =>
            Math.max(highestId, student.id),
          0
        ) + 1;
  
    const classYearOrder: Record<ClassYear, number> = {
      Freshman: 1,
      Sophomore: 2,
      Junior: 3,
      Senior: 4
    };
  
    function saveStudents(): void {
      localStorage.setItem(
        storageKey,
        JSON.stringify(repository.getAllStudents())
      );
    }
  
    function showFormMessage(
      message: string,
      messageType: "success" | "error"
    ): void {
      formMessage.textContent = message;
      formMessage.classList.remove(
        "hidden",
        "border-emerald-300",
        "bg-emerald-50",
        "text-emerald-900",
        "border-red-300",
        "bg-red-50",
        "text-red-900"
      );
  
      if (messageType === "success") {
        formMessage.classList.add(
          "border-emerald-300",
          "bg-emerald-50",
          "text-emerald-900"
        );
      } else {
        formMessage.classList.add(
          "border-red-300",
          "bg-red-50",
          "text-red-900"
        );
      }
    }
  
    function hideFormMessage(): void {
      formMessage.classList.add("hidden");
      formMessage.textContent = "";
    }
  
    function setNameValidation(
      input: HTMLInputElement,
      label: HTMLLabelElement,
      errorMessage: HTMLElement,
      isValid: boolean
    ): void {
      input.classList.toggle("field-invalid", !isValid);
      label.classList.toggle("text-red-800", !isValid);
      errorMessage.classList.toggle("hidden", isValid);
      input.setAttribute("aria-invalid", String(!isValid));
    }
  
    function clearValidation(): void {
      setNameValidation(
        firstNameInput,
        firstNameLabel,
        firstNameError,
        true
      );
  
      setNameValidation(
        lastNameInput,
        lastNameLabel,
        lastNameError,
        true
      );
    }
  
    function validateForm(): boolean {
      const firstNameIsValid = firstNameInput.value.trim().length > 0;
      const lastNameIsValid = lastNameInput.value.trim().length > 0;
  
      setNameValidation(
        firstNameInput,
        firstNameLabel,
        firstNameError,
        firstNameIsValid
      );
  
      setNameValidation(
        lastNameInput,
        lastNameLabel,
        lastNameError,
        lastNameIsValid
      );
  
      if (!firstNameIsValid) {
        showFormMessage(
          "Please correct the marked field before saving.",
          "error"
        );
        firstNameInput.focus();
        return false;
      }
  
      if (!lastNameIsValid) {
        showFormMessage(
          "Please correct the marked field before saving.",
          "error"
        );
        lastNameInput.focus();
        return false;
      }
  
      if (
        emailInput.value.trim() === "" ||
        !emailInput.validity.valid
      ) {
        showFormMessage(
          "Please enter a valid student email address.",
          "error"
        );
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
          showFormMessage(
            "GPA must be a number between 0.0 and 4.0.",
            "error"
          );
          gpaInput.focus();
          return false;
        }
      }
  
      return true;
    }
  
    function getFilteredAndSortedStudents(): Student[] {
      const searchTerm = searchInput.value.trim().toLowerCase();
      const selectedProgram = programFilter.value;
  
      const matchingStudents = repository.findStudents(
        (student: Student): boolean => {
          const fullName =
            `${student.firstName} ${student.lastName}`.toLowerCase();
  
          const matchingSkill = student.skills.some(
            (skill: string): boolean =>
              skill.toLowerCase().includes(searchTerm)
          );
  
          const matchesSearch =
            searchTerm === "" ||
            fullName.includes(searchTerm) ||
            matchingSkill;
  
          const matchesProgram =
            selectedProgram === "All" ||
            student.program === selectedProgram;
  
          return matchesSearch && matchesProgram;
        }
      );
  
      switch (sortSelect.value) {
        case "name-ascending":
          matchingStudents.sort(
            (firstStudent: Student, secondStudent: Student): number =>
              `${firstStudent.lastName} ${firstStudent.firstName}`.localeCompare(
                `${secondStudent.lastName} ${secondStudent.firstName}`
              )
          );
          break;
  
        case "name-descending":
          matchingStudents.sort(
            (firstStudent: Student, secondStudent: Student): number =>
              `${secondStudent.lastName} ${secondStudent.firstName}`.localeCompare(
                `${firstStudent.lastName} ${firstStudent.firstName}`
              )
          );
          break;
  
        case "year-ascending":
          matchingStudents.sort(
            (firstStudent: Student, secondStudent: Student): number =>
              classYearOrder[firstStudent.year] -
              classYearOrder[secondStudent.year]
          );
          break;
  
        case "year-descending":
          matchingStudents.sort(
            (firstStudent: Student, secondStudent: Student): number =>
              classYearOrder[secondStudent.year] -
              classYearOrder[firstStudent.year]
          );
          break;
      }
  
      return matchingStudents;
    }
  
    function refreshDirectory(): void {
      const allStudents = repository.getAllStudents();
      const visibleStudents = getFilteredAndSortedStudents();
  
      renderDirectory(visibleStudents);
      updateResultCount(visibleStudents.length, allStudents.length);
    }
  
    function refreshApplication(): void {
      refreshDirectory();
      populateSkillSuggestions(repository.getAllStudents());
    }
  
    function updateBioCount(): void {
      bioCount.textContent =
        `${bioTextArea.value.length} / 300 characters`;
    }
  
    function setFormDisabled(isDisabled: boolean): void {
      personalFieldset.disabled = isDisabled;
      academicFieldset.disabled = isDisabled;
      profileFieldset.disabled = isDisabled;
      saveButton.disabled = isDisabled;
    }

    resetButton.addEventListener("click", hideFormMessage);
  
    form.addEventListener("submit", (event: SubmitEvent): void => {
      event.preventDefault();
      hideFormMessage();
  
      if (!validateForm()) {
        return;
      }
  
      setFormDisabled(true);
  
      const skills = skillsInput.value
        .split(",")
        .map((skill: string): string => skill.trim())
        .filter((skill: string): boolean => skill.length > 0);
  
      const newStudent: Student = {
        id: nextId,
        firstName: firstNameInput.value.trim(),
        lastName: lastNameInput.value.trim(),
        program: programSelect.value as Program,
        year: classYearSelect.value as ClassYear,
        email: emailInput.value.trim(),
        bio: bioTextArea.value.trim(),
        skills,
        gpa:
          gpaInput.value === ""
            ? undefined
            : Number(gpaInput.value),
        photoUrl:
          photoUrlInput.value.trim() === ""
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
  
      showFormMessage(
        `${newStudent.firstName} ${newStudent.lastName} was added successfully.`,
        "success"
      );
    });
  
    form.addEventListener("reset", (): void => {
        window.setTimeout((): void => {
          clearValidation();
          updateBioCount();
        }, 0);
      });
  
    firstNameInput.addEventListener("input", (): void => {
      if (firstNameInput.value.trim() !== "") {
        setNameValidation(
          firstNameInput,
          firstNameLabel,
          firstNameError,
          true
        );
      }
    });
  
    lastNameInput.addEventListener("input", (): void => {
      if (lastNameInput.value.trim() !== "") {
        setNameValidation(
          lastNameInput,
          lastNameLabel,
          lastNameError,
          true
        );
      }
    });
  
    bioTextArea.addEventListener("input", updateBioCount);
  
    searchInput.addEventListener("input", refreshDirectory);
    programFilter.addEventListener("change", refreshDirectory);
    sortSelect.addEventListener("change", refreshDirectory);
  
    directory.addEventListener("click", (event: MouseEvent): void => {
      const clickedElement = event.target as HTMLElement;
      const deleteButton = clickedElement.closest(
        ".delete-button"
      ) as HTMLButtonElement | null;
  
      if (deleteButton === null) {
        return;
      }
  
      const studentId = Number(deleteButton.dataset.studentId);
  
      const studentToDelete = repository
        .getAllStudents()
        .find((student: Student): boolean => student.id === studentId);
  
      if (studentToDelete === undefined) {
        return;
      }
  
      const shouldDelete = window.confirm(
        `Delete ${studentToDelete.firstName} ${studentToDelete.lastName}?`
      );
  
      if (!shouldDelete) {
        return;
      }
  
      const studentWasRemoved = repository.removeStudent(studentId);
  
      if (studentWasRemoved) {
        saveStudents();
        refreshApplication();
      }
    });
  
    document.addEventListener("keydown", (event: KeyboardEvent): void => {
      const activeElement = document.activeElement as HTMLElement | null;
      const activeTag = activeElement?.tagName.toLowerCase();
  
      const isTyping =
        activeTag === "input" ||
        activeTag === "textarea" ||
        activeTag === "select" ||
        activeElement?.isContentEditable === true;
  
      if (
        event.key === "/" &&
        !isTyping &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  
    updateBioCount();
    refreshApplication();
  });
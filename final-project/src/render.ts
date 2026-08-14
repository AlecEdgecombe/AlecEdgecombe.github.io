function createInitialsAvatar(student: Student): HTMLDivElement {
    const avatar = document.createElement("div");
    const initials =
      student.firstName.charAt(0).toUpperCase() +
      student.lastName.charAt(0).toUpperCase();
  
    avatar.className =
      "flex h-24 w-24 shrink-0 items-center justify-center rounded-full " +
      "bg-emerald-100 text-2xl font-bold text-emerald-800 ring-4 ring-white shadow";
  
    avatar.textContent = initials;
    avatar.setAttribute(
      "aria-label",
      `${student.firstName} ${student.lastName} initials`
    );
  
    return avatar;
  }
  
  function createStudentCard(student: Student): HTMLElement {
    const card = document.createElement("article");
  
    card.className =
      "student-card flex h-full flex-col rounded-2xl border border-slate-200 " +
      "bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl";
  
    const topSection = document.createElement("div");
    topSection.className = "flex items-start gap-4";
  
    const photoContainer = document.createElement("div");
    photoContainer.className = "shrink-0";
  
    if (student.photoUrl) {
      const photo = document.createElement("img");
      photo.src = student.photoUrl;
      photo.alt = `Portrait of ${student.firstName} ${student.lastName}`;
      photo.className =
        "h-24 w-24 rounded-full object-cover ring-4 ring-emerald-100 shadow";
  
      photo.addEventListener("error", (): void => {
        photo.replaceWith(createInitialsAvatar(student));
      });
  
      photoContainer.appendChild(photo);
    } else {
      photoContainer.appendChild(createInitialsAvatar(student));
    }
  
    const headingContainer = document.createElement("div");
    headingContainer.className = "min-w-0 flex-1";
  
    const studentName = document.createElement("h3");
    studentName.className = "text-xl font-bold text-slate-900";
    studentName.textContent = `${student.firstName} ${student.lastName}`;
  
    const program = document.createElement("p");
    program.className = "mt-1 font-semibold text-emerald-700";
    program.textContent = student.program;
  
    const year = document.createElement("p");
    year.className = "text-sm text-slate-500";
    year.textContent = student.year;
  
    headingContainer.append(studentName, program, year);
    topSection.append(photoContainer, headingContainer);
  
    const bio = document.createElement("p");
    bio.className = "mt-5 flex-grow leading-7 text-slate-600";
    bio.textContent = student.bio;
  
    const email = document.createElement("a");
    email.href = `mailto:${student.email}`;
    email.className =
      "mt-4 break-all font-medium text-emerald-700 underline-offset-4 " +
      "hover:underline focus-visible:outline-none focus-visible:ring-2 " +
      "focus-visible:ring-emerald-600";
    email.textContent = student.email;
  
    const skillsHeading = document.createElement("h4");
    skillsHeading.className =
      "mt-5 text-xs font-bold uppercase tracking-wider text-slate-500";
    skillsHeading.textContent = "Skills";
  
    const skillsList = document.createElement("ul");
    skillsList.className = "mt-2 flex flex-wrap gap-2";
    skillsList.setAttribute(
      "aria-label",
      `${student.firstName} ${student.lastName}'s skills`
    );
  
    student.skills.forEach((skill: string): void => {
      const skillItem = document.createElement("li");
      skillItem.className =
        "rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800";
      skillItem.textContent = skill;
      skillsList.appendChild(skillItem);
    });
  
    const cardFooter = document.createElement("div");
    cardFooter.className =
      "mt-6 flex items-center justify-between border-t border-slate-100 pt-4";
  
    const gpa = document.createElement("p");
    gpa.className = "text-sm font-semibold text-slate-600";
    gpa.textContent =
      student.gpa !== undefined
        ? `GPA: ${student.gpa.toFixed(1)}`
        : "GPA: Not provided";
  
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className =
      "delete-button rounded-lg border border-red-200 bg-red-50 px-4 py-2 " +
      "text-sm font-bold text-red-700 transition hover:bg-red-100 " +
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 " +
      "focus-visible:ring-offset-2";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.studentId = student.id.toString();
    deleteButton.setAttribute(
      "aria-label",
      `Delete ${student.firstName} ${student.lastName}`
    );
  
    cardFooter.append(gpa, deleteButton);
    card.append(
      topSection,
      bio,
      email,
      skillsHeading,
      skillsList,
      cardFooter
    );
  
    return card;
  }
  
  function renderDirectory(students: Student[]): void {
    const directory = document.getElementById("directory") as HTMLElement;
  
    directory.replaceChildren();
  
    if (students.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className =
        "col-span-full rounded-2xl border-2 border-dashed border-emerald-200 " +
        "bg-white px-6 py-16 text-center";
  
      const emptyHeading = document.createElement("h3");
      emptyHeading.className = "text-xl font-bold text-slate-800";
      emptyHeading.textContent = "No students found";
  
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "mt-2 text-slate-600";
      emptyMessage.textContent =
        "Try changing your search or program filter, or add a new student.";
  
      emptyState.append(emptyHeading, emptyMessage);
      directory.appendChild(emptyState);
      return;
    }
  
    students.forEach((student: Student): void => {
      directory.appendChild(createStudentCard(student));
    });
  }
  
  function populateSkillSuggestions(students: Student[]): void {
    const skillDataList = document.getElementById(
      "skill-options"
    ) as HTMLDataListElement;
  
    const uniqueSkills = new Set<string>();
  
    students.forEach((student: Student): void => {
      student.skills.forEach((skill: string): void => {
        uniqueSkills.add(skill);
      });
    });
  
    skillDataList.replaceChildren();
  
    [...uniqueSkills]
      .sort((firstSkill: string, secondSkill: string): number =>
        firstSkill.localeCompare(secondSkill)
      )
      .forEach((skill: string): void => {
        const option = document.createElement("option") as HTMLOptionElement;
        option.value = skill;
        skillDataList.appendChild(option);
      });
  }
  
  function updateResultCount(visibleCount: number, totalCount: number): void {
    const resultCount = document.getElementById(
      "result-count"
    ) as HTMLOutputElement;
  
    resultCount.textContent =
      `Showing ${visibleCount} of ${totalCount} ` +
      `${totalCount === 1 ? "student" : "students"}`;
  }
const seedStudents: Student[] = [
    {
      id: 1,
      firstName: "Jordan",
      lastName: "Lee",
      program: "Web Development",
      year: "Freshman",
      email: "jordan.lee@example.edu",
      bio: "Jordan enjoys building accessible websites and learning modern front-end development.",
      skills: ["HTML", "CSS", "JavaScript"],
      gpa: 3.7,
      photoUrl: "assets/photos/student1.jpg"
    },
    {
      id: 2,
      firstName: "Maya",
      lastName: "Patel",
      program: "Cybersecurity",
      year: "Sophomore",
      email: "maya.patel@example.edu",
      bio: "Maya is interested in network security, ethical hacking, and protecting user data.",
      skills: ["Linux", "Python", "Network Security"],
      gpa: 3.9,
      photoUrl: "assets/photos/student2.jpg"
    },
    {
      id: 3,
      firstName: "Ethan",
      lastName: "Brooks",
      program: "Networking",
      year: "Junior",
      email: "ethan.brooks@example.edu",
      bio: "Ethan likes configuring networks and troubleshooting difficult technology problems.",
      skills: ["Cisco", "TCP/IP", "Troubleshooting"],
      photoUrl: "assets/photos/student3.jpg"
    },
    {
      id: 4,
      firstName: "Sophia",
      lastName: "Martinez",
      program: "Application Development",
      year: "Senior",
      email: "sophia.martinez@example.edu",
      bio: "Sophia develops practical desktop and mobile applications with a focus on usability.",
      skills: ["C#", "SQL", ".NET"],
      gpa: 3.8,
      photoUrl: "assets/photos/student4.jpg"
    },
    {
      id: 5,
      firstName: "Noah",
      lastName: "Williams",
      program: "Information Technology",
      year: "Sophomore",
      email: "noah.williams@example.edu",
      bio: "Noah enjoys computer repair, technical support, and helping others solve technology issues.",
      skills: ["Hardware", "Windows", "Technical Support"],
      photoUrl: "assets/photos/student5.jpg"
    },
    {
      id: 6,
      firstName: "Ava",
      lastName: "Thompson",
      program: "Web Development",
      year: "Junior",
      email: "ava.thompson@example.edu",
      bio: "Ava creates responsive websites and enjoys turning creative designs into working pages.",
      skills: ["TypeScript", "Tailwind CSS", "Git"],
      gpa: 3.6,
      photoUrl: "assets/photos/student6.jpg"
    },
    {
      id: 7,
      firstName: "Liam",
      lastName: "Nguyen",
      program: "Cybersecurity",
      year: "Senior",
      email: "liam.nguyen@example.edu",
      bio: "Liam studies vulnerability testing and hopes to become a security analyst.",
      skills: ["Wireshark", "Linux", "Risk Analysis"],
      gpa: 3.5,
      photoUrl: "assets/photos/student7.jpg"
    },
    {
      id: 8,
      firstName: "Isabella",
      lastName: "Clark",
      program: "Networking",
      year: "Freshman",
      email: "isabella.clark@example.edu",
      bio: "Isabella is learning how connected systems communicate and how networks support businesses.",
      skills: ["Networking", "Cloud Computing", "Teamwork"],
      photoUrl: "assets/photos/student8.jpg"
    },
    {
      id: 9,
      firstName: "Lucas",
      lastName: "Anderson",
      program: "Application Development",
      year: "Junior",
      email: "lucas.anderson@example.edu",
      bio: "Lucas enjoys solving problems with code and building applications backed by databases.",
      skills: ["Java", "SQL", "Problem Solving"],
      gpa: 3.4,
      photoUrl: "assets/photos/student9.jpg"
    },
    {
      id: 10,
      firstName: "Emma",
      lastName: "Davis",
      program: "Information Technology",
      year: "Senior",
      email: "emma.davis@example.edu",
      bio: "Emma is preparing for a career in IT support and technology project coordination.",
      skills: ["Project Management", "Microsoft 365", "Communication"]
    }
  ];
  
  class StudentRepository {
    private students: Student[];
  
    public constructor(initialStudents: Student[]) {
      this.students = [...initialStudents];
    }
  
    public addStudent(student: Student): void {
      this.students.push(student);
    }
  
    public removeStudent(id: number): boolean {
      const originalLength = this.students.length;
  
      this.students = this.students.filter(
        (student: Student): boolean => student.id !== id
      );
  
      return this.students.length < originalLength;
    }
  
    public getAllStudents(): Student[] {
      return [...this.students];
    }
  
    public findStudents(
      predicate: (student: Student) => boolean
    ): Student[] {
      return this.students.filter(predicate);
    }
  }
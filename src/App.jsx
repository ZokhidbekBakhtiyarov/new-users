import "./App.css";
function App() {
  const users = [
    {
      image: "https://picsum.photos/200?random=1",
      email: "john.doe1@example.com",
      name: "John",
      surname: "Doe",
      age: 28,
      position: "Frontend Developer",
    },
    {
      image: "https://picsum.photos/200?random=2",
      email: "jane.smith2@example.com",
      name: "Jane",
      surname: "Smith",
      age: 25,
      position: "UI/UX Designer",
    },
    {
      image: "https://picsum.photos/200?random=3",
      email: "michael.brown3@example.com",
      name: "Michael",
      surname: "Brown",
      age: 32,
      position: "Backend Developer",
    },
    {
      image: "https://picsum.photos/200?random=4",
      email: "emily.johnson4@example.com",
      name: "Emily",
      surname: "Johnson",
      age: 27,
      position: "Project Manager",
    },
    {
      image: "https://picsum.photos/200?random=5",
      email: "david.wilson5@example.com",
      name: "David",
      surname: "Wilson",
      age: 30,
      position: "DevOps Engineer",
    },
    {
      image: "https://picsum.photos/200?random=6",
      email: "sophia.miller6@example.com",
      name: "Sophia",
      surname: "Miller",
      age: 24,
      position: "QA Engineer",
    },
    {
      image: "https://picsum.photos/200?random=7",
      email: "daniel.moore7@example.com",
      name: "Daniel",
      surname: "Moore",
      age: 35,
      position: "Product Owner",
    },
    {
      image: "https://picsum.photos/200?random=8",
      email: "olivia.taylor8@example.com",
      name: "Olivia",
      surname: "Taylor",
      age: 26,
      position: "Graphic Designer",
    },
    {
      image: "https://picsum.photos/200?random=9",
      email: "james.anderson9@example.com",
      name: "James",
      surname: "Anderson",
      age: 31,
      position: "System Administrator",
    },
    {
      image: "https://picsum.photos/200?random=10",
      email: "mia.thomas10@example.com",
      name: "Mia",
      surname: "Thomas",
      age: 23,
      position: "Content Manager",
    },
    {
      image: "https://picsum.photos/200?random=11",
      email: "alex.clark11@example.com",
      name: "Alex",
      surname: "Clark",
      age: 29,
      position: "Mobile Developer",
    },
    {
      image: "https://picsum.photos/200?random=12",
      email: "isabella.lewis12@example.com",
      name: "Isabella",
      surname: "Lewis",
      age: 28,
      position: "Data Analyst",
    },
    {
      image: "https://picsum.photos/200?random=13",
      email: "logan.robinson13@example.com",
      name: "Logan",
      surname: "Robinson",
      age: 33,
      position: "Team Lead",
    },
    {
      image: "https://picsum.photos/200?random=14",
      email: "ava.walker14@example.com",
      name: "Ava",
      surname: "Walker",
      age: 22,
      position: "Intern",
    },
    {
      image: "https://picsum.photos/200?random=15",
      email: "henry.hall15@example.com",
      name: "Henry",
      surname: "Hall",
      age: 34,
      position: "Cloud Architect",
    },
    {
      image: "https://picsum.photos/200?random=16",
      email: "amelia.allen16@example.com",
      name: "Amelia",
      surname: "Allen",
      age: 27,
      position: "Copywriter",
    },
    {
      image: "https://picsum.photos/200?random=17",
      email: "ethan.young17@example.com",
      name: "Ethan",
      surname: "Young",
      age: 30,
      position: "Cybersecurity Specialist",
    },
    {
      image: "https://picsum.photos/200?random=18",
      email: "harper.king18@example.com",
      name: "Harper",
      surname: "King",
      age: 26,
      position: "SEO Specialist",
    },
    {
      image: "https://picsum.photos/200?random=19",
      email: "jack.wright19@example.com",
      name: "Jack",
      surname: "Wright",
      age: 31,
      position: "Database Administrator",
    },
    {
      image: "https://picsum.photos/200?random=20",
      email: "charlotte.hill20@example.com",
      name: "Charlotte",
      surname: "Hill",
      age: 29,
      position: "Business Analyst",
    },
  ];
  return (
    <div className="cards">
      {" "}
      {users.map(({ image, email, name, surname, position }, index) => (
        <div key={index} className="card">
          {" "}
          <div className="left">
            {" "}
            <img src={image} alt={name} />{" "}
          </div>{" "}
          <div className="right">
            {" "}
            <h2>
              {" "}
              {name} {surname}{" "}
            </h2>{" "}
            <p className="role">{position}</p> <p className="email">{email}</p>{" "}
          </div>{" "}
        </div>
      ))}{" "}
    </div>
  );
}
export default App;

 type ProfileProps = {
    name: string;
    semester: string;
    department: string;
  };
  
  export function MyProfile({ name, semester, department }: ProfileProps) {
    return (
      <section className="Profile">
        <h2>Name: {name}</h2>
        <p>Semester: {semester}</p>
        <p>Department: {department}</p>
      </section>
    );
  }
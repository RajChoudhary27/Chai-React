import React from 'react'
const user = [
  {
    id: 1,
    name: "Chloe Harrison",
    role: "Product Designer",
    image: "https://i.pravatar.cc/150?img=1",
    skills: ["Figma", "UX Design"],
    rating: 4.5,
    earned: "$15K+",
    rate: "$80/hr"
  },
  {
    id: 2,
    name: "Emma Wilson",
    role: "UI Designer",
    image: "https://i.pravatar.cc/150?img=2",
    skills: ["Adobe XD", "Figma"],
    rating: 4.8,
    earned: "$20K+",
    rate: "$95/hr"
  },
  {
    id: 3,
    name: "Liam Johnson",
    role: "Frontend Developer",
    image: "https://i.pravatar.cc/150?img=3",
    skills: ["React", "JavaScript"],
    rating: 4.7,
    earned: "$18K+",
    rate: "$85/hr"
  },
  {
    id: 4,
    name: "Sophia Brown",
    role: "UX Researcher",
    image: "https://i.pravatar.cc/150?img=4",
    skills: ["Research", "Wireframing"],
    rating: 4.9,
    earned: "$25K+",
    rate: "$100/hr"
  },
  {
    id: 5,
    name: "Noah Davis",
    role: "Backend Developer",
    image: "https://i.pravatar.cc/150?img=5",
    skills: ["Java", "Spring Boot"],
    rating: 4.6,
    earned: "$22K+",
    rate: "$90/hr"
  },
  {
    id: 6,
    name: "Olivia Martinez",
    role: "Graphic Designer",
    image: "https://i.pravatar.cc/150?img=6",
    skills: ["Photoshop", "Illustrator"],
    rating: 4.4,
    earned: "$12K+",
    rate: "$70/hr"
  },
  {
    id: 7,
    name: "William Anderson",
    role: "Full Stack Developer",
    image: "https://i.pravatar.cc/150?img=7",
    skills: ["React", "Node.js"],
    rating: 4.9,
    earned: "$30K+",
    rate: "$110/hr"
  },
  {
    id: 8,
    name: "Ava Thomas",
    role: "Mobile App Developer",
    image: "https://i.pravatar.cc/150?img=8",
    skills: ["Flutter", "Firebase"],
    rating: 4.7,
    earned: "$19K+",
    rate: "$88/hr"
  },
  {
    id: 9,
    name: "James Taylor",
    role: "Data Analyst",
    image: "https://i.pravatar.cc/150?img=9",
    skills: ["Python", "SQL"],
    rating: 4.8,
    earned: "$24K+",
    rate: "$98/hr"
  },
  {
    id: 10,
    name: "Isabella Moore",
    role: "AI Engineer",
    image: "https://i.pravatar.cc/150?img=10",
    skills: ["Machine Learning", "Python"],
    rating: 5.0,
    earned: "$40K+",
    rate: "$150/hr"
  }
];
export { user };
export const data = () => {
  return (
    <div>
        {user.map((user) => (
          <div key={user.id}>
            {user.name}, {user.role}, {user.image}, {user.skills.join(', ')}, {user.rating}, {user.earned}, {user.rate}
          </div>
        ))}
    </div>
  )
}
export default data

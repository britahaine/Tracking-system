import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import { resumes } from "~/constants";
import ResumeCard from "~/components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  return (
    <>
    <Navbar />
    <main className="bg-[url('/images/bg-main.svg')] bg-cover ">
      <section className="main-content">
        <div className="page-heading">
          <h1>Track Your Applications,Get Feedback & Resume Ratings</h1>
          <p>Review your applications and get AI-powered feedback to improve your chances of landing your dream job.</p>
        </div>

      </section>

      {resumes.map((resume) => (
       
       <ResumeCard key={resume.id}  resume={resume}/>
      ))}

      
      </main>
    </>
  );
}

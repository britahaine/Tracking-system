import { useEffect } from "react";
import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import { resumes } from "~/constants";
import ResumeCard from "~/components/ResumeCard";
import { useNavigate, type NavigateFunction } from "react-router";
import { usePuterStore } from "~/lib/puter";
import Upload from "./upload";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
 const { auth } = usePuterStore();
 
  const navigate:NavigateFunction = useNavigate();

  

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate("/auth?next=/");
    }
  }, [auth.isAuthenticated]);

  return (
    <>
    <Navbar />
    <main className="bg-[url('/images/bg-main.svg')] bg-cover ">
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Track Your Applications,Get Feedback & Resume Ratings</h1>
          <p>Review your applications and get AI-powered feedback to improve your chances of landing your dream job.</p>
        </div>

     
     {resumes.length > 0 && (
  <div className="resumes-section">
    {resumes.map((resume) => (
      <ResumeCard key={resume.id} resume={resume} />
    ))}
  </div>
)}
 </section>
      </main>
    </>
  );
}

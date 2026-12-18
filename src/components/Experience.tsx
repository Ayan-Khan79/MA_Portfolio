import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building,
  Calendar,
  CheckCircle,
  ExternalLink,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const Experience = () => {
  const fullTimeRole = {
    company: "Capgemini",
    position: "A4 Analyst – Software Engineer",
    duration: "Dec 2026 – Present",
    type: "Full-Time",
    description:
      "Started my professional journey as an A4 Analyst – Software Engineer at Capgemini. Excited to collaborate with talented professionals, strengthen my technical expertise, solve real-world challenges, and contribute to innovative technology solutions.",
    skills: [
      "Software Engineering",
      "Problem Solving",
      "Technical Learning",
      "Team Collaboration",
      "Professional Growth",
    ],
  };

  const training = {
    company: "Capgemini",
    position: "Exceller Edge Fellow",
    duration: "Jan 12, 2026 – May 22, 2026",
    type: "Fellowship Program",
    description:
      "Successfully completed the Capgemini Exceller Edge Fellowship Program and received a Certificate of Recognition from Capgemini.",
    status: "Successfully Completed",
    certificate: "https://drive.google.com/file/d/1divSQOUQcYCZXfCWqbwgbAspq-IstgkP/view?usp=sharing",
  };

  const internship = {
    company: "Techplement",
    position: "Web Development Intern",
    duration: "Nov 1 – Nov 30, 2024",
    type: "Virtual Internship",
    certificate:
      "https://drive.google.com/file/d/1W0fYKBmsSeZMhQ8qPe4JzOljQPqdsaoR/view?usp=sharing",
    responsibilities: [
      "Optimized database queries for faster data retrieval, improving application performance by 30%",
      "Implemented API optimizations to reduce response times and enhance user experience",
      "Collaborated with development team to deliver high-quality web solutions",
      "Gained hands-on experience with production-level web development practices",
    ],
  };

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Work{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            My professional journey, from industry fellowship to building a
            career in software engineering.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* 1. CAPGEMINI FULL-TIME ROLE - PRIMARY HIGHLIGHT */}
          <Card className="border-0 shadow-2xl overflow-hidden ring-1 ring-primary/20">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-primary to-secondary p-8 lg:p-10 text-white">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Building className="w-7 h-7" />
                      <h3 className="text-3xl font-bold">
                        {fullTimeRole.company}
                      </h3>
                    </div>

                    <p className="text-xl lg:text-2xl font-semibold text-white/95">
                      {fullTimeRole.position}
                    </p>

                    <span className="inline-block mt-3 text-sm bg-white/20 px-4 py-1.5 rounded-full">
                      {fullTimeRole.type}
                    </span>
                  </div>

                  <div className="flex flex-col lg:items-end gap-3">
                    <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {fullTimeRole.duration}
                      </span>
                    </div>

                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-green-300 animate-pulse" />
                      Currently Working
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-8 lg:p-10">
                <h4 className="text-xl font-semibold mb-4 text-foreground">
                  Role Overview
                </h4>

                <p className="text-muted-foreground leading-relaxed text-base">
                  {fullTimeRole.description}
                </p>

                <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/10">
                  <h5 className="font-semibold text-foreground mb-4">
                    Professional Focus
                  </h5>

                  <div className="flex flex-wrap gap-2">
                    {fullTimeRole.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 2. CAPGEMINI EXCELLER EDGE FELLOWSHIP */}
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-blue-700 to-primary p-7 text-white">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <GraduationCap className="w-6 h-6" />
                      <h3 className="text-2xl font-bold">{training.company}</h3>
                    </div>

                    <p className="text-lg font-semibold text-white/90">
                      {training.position}
                    </p>

                    <span className="inline-block mt-2 text-xs bg-white/20 px-3 py-1 rounded-full">
                      {training.type}
                    </span>
                  </div>

                  <div className="flex flex-col lg:items-end gap-2">
                    <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {training.duration}
                      </span>
                    </div>

                    <span className="text-sm text-white/90">Completed</span>

                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white text-blue-700 hover:bg-blue-50 border-white"
                      asChild
                    >
                      <a
                        href={training.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Certificate
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-7">
                <h4 className="text-lg font-semibold mb-3 text-foreground">
                  Fellowship Overview
                </h4>

                <p className="text-muted-foreground leading-relaxed">
                  {training.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-green-600 text-sm font-semibold">
                  <CheckCircle className="w-5 h-5" />
                  {training.status}
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  Certificate of Recognition awarded by Capgemini Early Careers
                  Program – India.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 3. TECHPLEMENT VIRTUAL INTERNSHIP - COMPACT */}
          <Card className="border border-border/60 shadow-sm overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-muted text-muted-foreground">
                    <Briefcase className="w-5 h-5" />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-foreground">
                      {internship.company}
                    </h4>

                    <p className="text-sm text-muted-foreground font-medium">
                      {internship.position}
                    </p>

                    <span className="text-xs text-muted-foreground">
                      {internship.type}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {internship.duration}
                  </div>

                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={internship.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Certificate
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;

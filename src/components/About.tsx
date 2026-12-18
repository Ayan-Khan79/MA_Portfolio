
import { Card, CardContent } from '@/components/ui/card';
import {
  GraduationCap,
  Award,
  Rocket,
  Briefcase,
  Code2,
  Cloud,
  Lightbulb,
  Laptop,
  Building2,
  Target
} from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B.Tech Computer Science Engineering",
      institution: "Galgotias University",
      grade: "CGPA: 8.4",
      status: "Completed",
      icon: <GraduationCap className="w-6 h-6 text-primary" />
    },
    {
      degree: "12th Grade - CBSE Board",
      institution: "The Children's Academy",
      grade: "78.8%",
      status: "Completed",
      icon: <Award className="w-6 h-6 text-secondary" />
    }
  ];

  const highlights = [
    {
      title: "Software Engineer at Capgemini",
      description:
        "Working as an Software Engineer, beginning my professional journey in enterprise technology and software development.",
      icon: <Building2 className="w-7 h-7 text-primary" />
    },
    {
      title: "Full-Stack Developer",
      description:
        "Building responsive web applications and scalable solutions using React, Node.js, Express, databases, and modern web technologies.",
      icon: <Code2 className="w-7 h-7 text-secondary" />
    },
    {
      title: "Real-World Project Experience",
      description:
        "Hands-on experience developing and deploying applications, including e-commerce platforms and full-stack projects.",
      icon: <Rocket className="w-7 h-7 text-accent" />
    },
    {
      title: "Continuous Learner",
      description:
        "Passionate about exploring emerging technologies, Generative AI, cloud infrastructure, and modern software engineering practices.",
      icon: <Lightbulb className="w-7 h-7 text-primary" />
    }
  ];

  const skills = [
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Firebase",
    "HTML & CSS",
    "Tailwind CSS",
    "Git & GitHub"
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Software Engineer at Capgemini | Full-Stack Developer |
            Computer Science Graduate
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Personal Bio */}
          <div className="space-y-6">

            <div className="card-gradient p-8 rounded-3xl shadow-sm border border-primary/5">

              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Laptop className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-2xl font-bold text-foreground">
                  My Journey
                </h3>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                Hey, I'm <b className="text-foreground">Mohammad Ayan</b>,
                a Computer Science Engineering graduate from
                <b className="text-foreground"> Galgotias University</b>,
                currently working at <b className="text-foreground">Capgemini </b>
                 as an <b className="text-foreground">Software Engineer</b>.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                My journey in technology started with a curiosity
                to understand how things work and evolved into
                a passion for building practical, user-focused
                software solutions. I have experience in full-stack
                web development, working with modern frontend
                frameworks, backend technologies, and databases.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Before starting my full-time professional journey,
                I successfully completed the
                <b className="text-foreground"> Capgemini Exceller Edge Fellowship Program</b>.
                I'm passionate about continuous learning, solving
                challenging problems, and transforming ideas into
                meaningful digital products.
              </p>

            </div>

            {/* Personal Highlights */}
            <div className="grid gap-4">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border hover:shadow-md transition-all group"
                >
                  <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                    {highlight.icon}
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {highlight.title}
                    </h4>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Education & Skills */}
          <div className="space-y-8">

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Education
              </h3>

              <div className="space-y-4">
                {education.map((edu, index) => (
                  <Card
                    key={index}
                    className="card-hover border-0 shadow-lg bg-card"
                  >
                    <CardContent className="p-6">

                      <div className="flex items-start gap-4">

                        <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                          {edu.icon}
                        </div>

                        <div className="flex-1 min-w-0">

                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <h4 className="font-semibold text-foreground">
                              {edu.degree}
                            </h4>

                            <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-green-500/10 text-green-600 border border-green-500/20">
                              {edu.status}
                            </span>
                          </div>

                          <p className="text-muted-foreground mb-2 text-sm">
                            {edu.institution}
                          </p>

                          <span className="text-sm font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            {edu.grade}
                          </span>

                        </div>
                      </div>

                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Technical Skills
              </h3>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">

                  <p className="text-sm text-muted-foreground mb-5">
                    Technologies and tools I have worked with.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </CardContent>
              </Card>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">

              <Card className="border-0 shadow-md bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardContent className="p-6 text-center">
                  <GraduationCap className="w-6 h-6 text-primary mx-auto mb-3" />

                  <div className="text-3xl font-bold text-primary mb-1">
                    8.4
                  </div>

                  <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                    Graduation CGPA
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md bg-gradient-to-br from-secondary/5 to-primary/5">
                <CardContent className="p-6 text-center">
                  <Rocket className="w-6 h-6 text-secondary mx-auto mb-3" />

                  <div className="text-3xl font-bold text-secondary mb-1">
                    5+
                  </div>

                  <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                    Projects Built
                  </div>
                </CardContent>
              </Card>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

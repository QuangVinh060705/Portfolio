"use client";

import React, { useState, useEffect } from "react";
import {
  Github,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code,
  Briefcase,
  GraduationCap,
  Award,
  User,
  Target,
  Sparkles,
} from "lucide-react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Create falling particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      size: 2 + Math.random() * 3,
    }));
    setParticles(newParticles);

    // Mouse move effect
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const projects = [
    {
      title: "Enterprise Attendance System using Facial Recognition",
      period: "01/2025 - 4/2025",
      description:
        "Developed an employee attendance system for easier HR management. Integrated Facenet for face recognition, allowing employees to check in via facial scanning.",
      highlights: [
        "Implemented role-based access for Admin, Manager, and Employee",
        "Manual check-in available in case of recognition errors",
        "Successfully deployed and received an A+ grade from instructor",
      ],
      tech: ["Facenet", "Python", "Role-based Access"],
      github: "#",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Robot Simulation",
      period: "6/2025 - 8/2025",
      description:
        "Programmed robot activities in a simulated café environment where the robot performs actions such as running, jumping, and dancing on stage to entertain customers.",
      highlights: [
        "Utilized C++ and OpenGL libraries",
        "Successfully simulated and received an A grade from supervisor",
      ],
      tech: ["C++", "OpenGL"],
      github: "#",
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  const skills = {
    "Back-end": ["Java/C#", "Sql Server/MongoDB", "ASP.net"],
    "Front-end": ["Framework React", "Javascript"],
    "Data Engineer": ["Pentaho"],
    "Soft Skills": [
      "Communication skills",
      "Problem-solving skills",
      "Persuasion skills",
    ],
  };

  const githubLinks = [
    {
      name: "Front-end HR",
      url: "https://github.com/QuangVinh060705/Front-end_HR.git",
    },
    {
      name: "Back-end Web",
      url: "https://github.com/QuangVinh060705/back-end_web.git",
    },
    {
      name: "Computer Graphics",
      url: "https://github.com/QuangVinh060705/Computer_Graphics.git",
    },
  ];

  const awards = [
    { year: "2025", title: "Certificate of Outstanding Student" },
    {
      year: "2024",
      title:
        "Consolation Prize in University-level Scientific Research Competition",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div
          className="absolute w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"
          style={{
            top: "10%",
            left: "10%",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            top: "60%",
            right: "10%",
            animation: "float 10s ease-in-out infinite",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            bottom: "10%",
            left: "50%",
            animation: "float 12s ease-in-out infinite",
            animationDelay: "4s",
          }}
        />

        {/* Falling Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60"
            style={{
              left: `${particle.x}%`,
              top: "-10px",
              animation: `fall ${particle.duration}s linear infinite`,
              animationDelay: `${particle.delay}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow: "0 0 10px rgba(34, 211, 238, 0.8)",
            }}
          />
        ))}

        {/* Mouse Follower */}
        <div
          className="absolute w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
          }}
        />
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-30px) translateX(30px);
          }
        }
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
          }
          50% {
            box-shadow: 0 0 40px rgba(34, 211, 238, 0.8);
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/70 backdrop-blur-xl z-50 border-b border-cyan-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-110 transition-transform cursor-pointer">
              <Sparkles className="inline-block mr-2" size={24} />
              NDQV
            </h1>
            <div className="flex gap-6">
              {["about", "experience", "skills", "awards", "contact"].map(
                (section) => (
                  <button
                    key={section}
                    onClick={() => setActiveSection(section)}
                    className={`capitalize transition-all relative group ${
                      activeSection === section
                        ? "text-cyan-400 font-semibold"
                        : "text-gray-300 hover:text-cyan-300"
                    }`}
                  >
                    {section}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 transform transition-transform ${
                        activeSection === section
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <div className="mb-6 relative inline-block group">
              <div className="w-40 h-40 mx-auto bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/50 group-hover:shadow-cyan-500/80 transition-all duration-500 group-hover:scale-110 animate-pulse">
                <div className="w-36 h-36 bg-slate-900 rounded-full flex items-center justify-center text-3xl font-bold group-hover:bg-slate-800 transition-colors">
                  NDQV
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
              Nguyen Dinh Quang Vinh
            </h1>
            <p className="text-2xl text-cyan-400 mb-6 animate-pulse">
              Software Intern
            </p>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
              Computer Science student at CMC University specializing in
              Full-stack Development and Data Engineering
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <a
                href="mailto:quangvinh.dinhnguyen0607@gmail.com"
                className="group flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 px-6 py-3 rounded-lg transition-all shadow-lg shadow-cyan-600/30 hover:shadow-cyan-600/50 hover:scale-105"
              >
                <Mail
                  size={20}
                  className="group-hover:rotate-12 transition-transform"
                />{" "}
                Contact Me
              </a>
              <a
                href="https://github.com/QuangVinh060705"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg transition-all hover:scale-105 border border-slate-600 hover:border-cyan-500"
              >
                <Github
                  size={20}
                  className="group-hover:rotate-12 transition-transform"
                />{" "}
                GitHub
              </a>
            </div>
            <div className="flex justify-center gap-6 text-gray-400 flex-wrap">
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer group">
                <Phone size={16} className="group-hover:animate-bounce" />{" "}
                0355247423
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer group">
                <MapPin size={16} className="group-hover:animate-bounce" /> Van
                phuc, Ha dong
              </div>
              <div className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer group">
                <User size={16} className="group-hover:animate-bounce" />{" "}
                06/07/2005
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      {activeSection === "about" && (
        <section className="py-20 px-6 bg-slate-900/30 backdrop-blur-sm relative z-10">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3 hover:scale-105 transition-transform">
              <Target className="text-cyan-400 animate-pulse" /> About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400 flex items-center gap-2 group-hover:gap-3 transition-all">
                    <GraduationCap
                      size={24}
                      className="group-hover:rotate-12 transition-transform"
                    />{" "}
                    Education
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold text-lg group-hover:text-cyan-300 transition-colors">
                        Computer Science
                      </p>
                      <p className="text-cyan-300">CMC University</p>
                      <p className="text-gray-400">2023 - 2025</p>
                      <p className="text-gray-300 mt-2 font-semibold">
                        GPA: 3.4/4.0
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Reference
                  </h3>
                  <p className="text-gray-300">
                    Faculty of Digital University, CMC University
                  </p>
                </div>
                <div className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2 group">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Interests
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2 hover:text-cyan-300 transition-colors cursor-pointer">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:animate-ping"></div>
                      Outdoor activities
                    </li>
                    <li className="flex items-center gap-2 hover:text-cyan-300 transition-colors cursor-pointer">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full group-hover:animate-ping"></div>
                      Learning and exploring
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Career Objective
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    In the next three months, my goal is to successfully
                    complete the internship program at the company while also
                    participating in and finalizing a real-world project to gain
                    valuable experience. I will make every effort and maximize
                    my abilities to achieve the best results. After finishing
                    the internship, I hope to have the opportunity to be
                    considered for full-time employment or to be recommended to
                    reputable partners.
                  </p>
                </div>
                <div className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                    Languages
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span>English Skills</span>
                        <span className="text-cyan-400">Intermediate</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-1000 hover:w-full"
                          style={{ width: "65%" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Experience/Projects Section */}
      {activeSection === "experience" && (
        <section className="py-20 px-6 relative z-10">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3 hover:scale-105 transition-transform">
              <Briefcase className="text-cyan-400 animate-pulse" /> Work
              Experience & Projects
            </h2>
            <div className="space-y-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-slate-800/70 p-8 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/40 hover:border-cyan-500/60 transition-all duration-500 hover:scale-105 hover:-translate-y-3 group relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <h3 className="text-2xl font-semibold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400">{project.period}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-4 text-lg relative z-10">
                    {project.description}
                  </p>
                  <ul className="space-y-2 mb-4 relative z-10">
                    {project.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-300 hover:text-cyan-300 transition-colors cursor-pointer group/item"
                      >
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 group-hover/item:animate-ping"></div>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-cyan-600/20 border border-cyan-500/30 px-3 py-1 rounded-lg text-sm hover:bg-cyan-600/40 hover:scale-110 transition-all cursor-pointer"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all hover:gap-3 relative z-10 group/link"
                    >
                      <Github
                        size={16}
                        className="group-hover/link:rotate-12 transition-transform"
                      />{" "}
                      View on GitHub
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 bg-slate-800/70 p-8 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105">
              <h3 className="text-2xl font-semibold mb-6 text-cyan-400 flex items-center gap-2">
                <Github size={28} className="animate-pulse" /> GitHub
                Repositories
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {githubLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-all group hover:scale-110 hover:-translate-y-1 border border-transparent hover:border-cyan-500/50"
                  >
                    <Code
                      size={20}
                      className="text-cyan-400 group-hover:rotate-12 transition-transform"
                    />
                    <span className="flex-1 group-hover:text-cyan-300 transition-colors">
                      {link.name}
                    </span>
                    <ExternalLink
                      size={16}
                      className="text-gray-400 group-hover:text-cyan-400 transition-colors group-hover:translate-x-1"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {activeSection === "skills" && (
        <section className="py-20 px-6 bg-slate-900/30 backdrop-blur-sm relative z-10">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3 hover:scale-105 transition-transform">
              <Code className="text-cyan-400 animate-pulse" /> Skills &
              Technologies
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, items]) => (
                <div
                  key={category}
                  className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2 group"
                >
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="bg-cyan-600/20 border border-cyan-500/30 hover:bg-cyan-600/40 hover:border-cyan-500/60 px-3 py-2 rounded-lg text-sm transition-all hover:scale-110 cursor-pointer hover:shadow-lg hover:shadow-cyan-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Awards Section */}
      {activeSection === "awards" && (
        <section className="py-20 px-6 relative z-10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3 hover:scale-105 transition-transform">
              <Award className="text-cyan-400 animate-pulse" /> Awards &
              Achievements
            </h2>
            <div className="space-y-6">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="bg-slate-800/70 p-6 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-2xl hover:shadow-cyan-500/40 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:-translate-y-2 flex items-center gap-6 group cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <div
                      className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg group-hover:shadow-cyan-500/50"
                      style={{ animation: "glow 2s ease-in-out infinite" }}
                    >
                      <Award size={32} />
                    </div>
                  </div>
                  <div>
                    <p className="text-cyan-400 font-semibold mb-1 group-hover:text-cyan-300 transition-colors">
                      {award.year}
                    </p>
                    <p className="text-xl text-gray-200 group-hover:text-white transition-colors">
                      {award.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === "contact" && (
        <section className="py-20 px-6 bg-slate-900/30 backdrop-blur-sm relative z-10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3 hover:scale-105 transition-transform">
              <Mail className="text-cyan-400 animate-pulse" /> Get In Touch
            </h2>
            <div className="bg-slate-800/70 p-8 rounded-xl border border-cyan-500/30 shadow-lg hover:shadow-cyan-500/50 hover:border-cyan-500/60 transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                    <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-600/40 transition-all group-hover:scale-110">
                      <Mail
                        className="text-cyan-400 group-hover:rotate-12 transition-transform"
                        size={24}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1 group-hover:text-cyan-300 transition-colors">
                        Email
                      </p>
                      <a
                        href="mailto:quangvinh.dinhnguyen0607@gmail.com"
                        className="text-gray-400 hover:text-cyan-400 transition-colors"
                      >
                        quangvinh.dinhnguyen0607@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                    <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-600/40 transition-all group-hover:scale-110">
                      <Phone
                        className="text-cyan-400 group-hover:rotate-12 transition-transform"
                        size={24}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1 group-hover:text-cyan-300 transition-colors">
                        Phone
                      </p>
                      <p className="text-gray-400">0355247423</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                    <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-600/40 transition-all group-hover:scale-110">
                      <MapPin
                        className="text-cyan-400 group-hover:rotate-12 transition-transform"
                        size={24}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1 group-hover:text-cyan-300 transition-colors">
                        Location
                      </p>
                      <p className="text-gray-400">
                        Van phuc, Ha dong, Vietnam
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <a
                    href="https://github.com/QuangVinh060705"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-all group hover:scale-105 hover:-translate-y-1 border border-transparent hover:border-cyan-500/50"
                  >
                    <Github
                      size={28}
                      className="text-cyan-400 group-hover:rotate-12 transition-transform"
                    />
                    <div className="flex-1">
                      <p className="font-semibold group-hover:text-cyan-300 transition-colors">
                        GitHub Profile
                      </p>
                      <p className="text-sm text-gray-400">@QuangVinh060705</p>
                    </div>
                    <ExternalLink
                      size={16}
                      className="text-gray-400 group-hover:text-cyan-400 transition-all group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
              <div className="text-center pt-6 border-t border-cyan-500/20">
                <p className="text-gray-400 text-lg hover:text-cyan-300 transition-colors cursor-pointer">
                  🚀 Available for internship opportunities and real-world
                  projects
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 py-8 px-6 border-t border-slate-700 relative z-10">
        <div className="container mx-auto max-w-6xl text-center text-gray-400 hover:text-cyan-400 transition-colors">
          <p>© 2024 Nguyen Dinh Quang Vinh. Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal as TerminalIcon,
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ExternalLink,
  Zap,
  Coffee,
  Code,
  Sparkles,
} from "lucide-react";
import { portfolioData, commandDescriptions } from "../data/portfolio";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState([]);
  const [showIntro, setShowIntro] = useState(true);
  const [matrixMode, setMatrixMode] = useState(false);

  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  const availableCommands = [
    "help",
    "about",
    "skills",
    "projects",
    "education",
    "experience",
    "achievements",
    "contact",
    "resume",
    "clear",
    "banner",
    "whoami",
    "sudo",
    "hack",
    "matrix",
    "coffee",
    "joke",
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Initial welcome animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
      setHistory([{ type: "output", content: getBanner() }]);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-suggest commands
  useEffect(() => {
    if (input) {
      const matches = availableCommands.filter((cmd) =>
        cmd.toLowerCase().startsWith(input.toLowerCase())
      );
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  }, [input]);

  const getBanner = () => {
    return `<div class="space-y-2">
<div class="text-green-400 font-bold text-lg animate-pulse">
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   ██╗   ██╗     ██╗     ██╗    ██╗    █████╗    ██╗           ║
║   ██║   ██║     ██║     ██║    ██║   ██╔══██╗   ██║           ║
║   ██║   ██║     ██║     ██║ █╗ ██║   ███████║   ██║           ║
║   ██║   ██║██   ██║     ██║███╗██║   ██╔══██║   ██║           ║
║   ╚██████╔╝╚█████╔╝     ╚███╔███╔╝   ██║  ██║   ███████╗      ║
║    ╚═════╝  ╚════╝       ╚══╝╚══╝    ╚═╝  ╚═╝   ╚══════╝      ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
</div>

<div class="mt-4 space-y-1">
  <div class="text-cyan-400 text-xl font-bold">Welcome to ${portfolioData.personal.name}'s Terminal Portfolio</div>
  <div class="text-yellow-400">${portfolioData.personal.title}</div>
  <div class="text-gray-400">${portfolioData.personal.tagline}</div>
</div>

<div class="mt-4 p-3 border-l-4 border-green-500 bg-gray-900/50">
  <div class="text-green-400 mb-2">✨ Quick Start Guide:</div>
  <div class="text-gray-300 space-y-1 text-sm">
    <div>→ Type <span class="text-cyan-400 font-bold">help</span> to see all available commands</div>
    <div>→ Click on command buttons below for quick access</div>
    <div>→ Use ↑↓ arrow keys to navigate command history</div>
    <div>→ Try secret commands: <span class="text-purple-400">whoami, sudo, coffee, joke</span></div>
  </div>
</div>

<div class="mt-3 text-gray-500 text-sm">
  💡 Tip: Click anywhere on the terminal to focus input
</div>
</div>`;
  };

  const getHelpCommand = () => {
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">📚 Available Commands:</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">about</div>
    <div class="text-gray-400 text-sm">Learn about Ujjwal - journey, passion, goals</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">skills</div>
    <div class="text-gray-400 text-sm">View technical skills with proficiency levels</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">projects</div>
    <div class="text-gray-400 text-sm">Explore detailed project showcases</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">education</div>
    <div class="text-gray-400 text-sm">View academic background and achievements</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">experience</div>
    <div class="text-gray-400 text-sm">See career aspirations and goals</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">achievements</div>
    <div class="text-gray-400 text-sm">Display accomplishments and certifications</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">contact</div>
    <div class="text-gray-400 text-sm">Get contact info and social links</div>
  </div>
  
  <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
    <div class="text-cyan-400 font-bold">resume</div>
    <div class="text-gray-400 text-sm">Download resume in PDF format</div>
  </div>
</div>

<div class="mt-4 p-3 border border-purple-500/30 rounded bg-purple-900/10">
  <div class="text-purple-400 font-bold mb-2">🎮 Special Commands:</div>
  <div class="text-gray-400 text-sm space-y-1">
    <div>• <span class="text-purple-300">clear</span> - Clear terminal screen</div>
    <div>• <span class="text-purple-300">banner</span> - Show welcome banner</div>
    <div>• <span class="text-purple-300">whoami</span> - Fun fact about Ujjwal</div>
    <div>• <span class="text-purple-300">sudo</span> - Try your luck 😉</div>
    <div>• <span class="text-purple-300">coffee</span> - Need energy?</div>
    <div>• <span class="text-purple-300">matrix</span> - Activate Matrix mode</div>
    <div>• <span class="text-purple-300">joke</span> - Random programming joke</div>
  </div>
</div>
</div>`;
  };

  const getAboutCommand = () => {
    const about = portfolioData.about;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-2">$ cat about.txt</div>

<div class="border-l-4 border-cyan-500 pl-4 space-y-3">
  <div class="text-gray-300 leading-relaxed">${about.intro}</div>
  
  <div class="mt-4">
    <div class="text-yellow-400 font-bold mb-2">🚀 What I Do:</div>
    <div class="space-y-1 text-gray-300">
      ${about.whatIDo.map((item) => `<div class="ml-2">${item}</div>`).join("")}
    </div>
  </div>
  
  <div class="mt-4">
    <div class="text-yellow-400 font-bold mb-2">🌟 My Journey:</div>
    <div class="text-gray-300 leading-relaxed">${about.journey}</div>
  </div>
  
  <div class="mt-4">
    <div class="text-yellow-400 font-bold mb-2">💡 My Passion:</div>
    <div class="text-gray-300 leading-relaxed">${about.passion}</div>
  </div>
  
  <div class="mt-4">
    <div class="text-yellow-400 font-bold mb-2">🎯 Current Focus:</div>
    <div class="text-gray-300 leading-relaxed">${about.currentFocus}</div>
  </div>
  
  <div class="mt-4">
    <div class="text-yellow-400 font-bold mb-2">🎓 My Goal:</div>
    <div class="text-gray-300 leading-relaxed">${about.goal}</div>
  </div>
  
  <div class="mt-4 p-3 bg-gray-900/50 rounded border border-gray-700">
    <div class="text-purple-400 font-bold mb-2">✨ Fun Facts:</div>
    <div class="space-y-1 text-gray-300 text-sm">
      ${about.funFacts.map((fact) => `<div>${fact}</div>`).join("")}
    </div>
  </div>
</div>
</div>`;
  };

  const getSkillsCommand = () => {
    const skills = portfolioData.skills;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ ls -la ~/skills/</div>

<div class="space-y-4">
  <!-- Programming Languages -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>💻</span> Programming Languages
    </div>
    <div class="space-y-3">
      ${skills.languages
        .map(
          (skill) => `
        <div class="space-y-1">
          <div class="flex justify-between items-center">
            <span class="text-cyan-400">${skill.icon} ${skill.name}</span>
            <span class="text-gray-400 text-sm">${skill.level}%</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-2">
            <div class="bg-gradient-to-r from-green-500 to-cyan-500 h-2 rounded-full" style="width: ${skill.level}%"></div>
          </div>
          <div class="text-gray-500 text-xs">${skill.experience} • ${skill.projects} projects</div>
        </div>
      `
        )
        .join("")}
    </div>
  </div>

  <!-- Frontend -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>🎨</span> Frontend Development
    </div>
    <div class="space-y-3">
      ${skills.frontend
        .map(
          (skill) => `
        <div class="space-y-1">
          <div class="flex justify-between items-center">
            <span class="text-cyan-400">${skill.icon} ${skill.name}</span>
            <span class="text-gray-400 text-sm">${skill.level}%</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-2">
            <div class="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style="width: ${skill.level}%"></div>
          </div>
          <div class="text-gray-500 text-xs">${skill.experience} experience</div>
        </div>
      `
        )
        .join("")}
    </div>
  </div>

  <!-- Backend -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>⚙️</span> Backend Development
    </div>
    <div class="space-y-3">
      ${skills.backend
        .map(
          (skill) => `
        <div class="space-y-1">
          <div class="flex justify-between items-center">
            <span class="text-cyan-400">${skill.icon} ${skill.name}</span>
            <span class="text-gray-400 text-sm">${skill.level}%</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-2">
            <div class="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full" style="width: ${skill.level}%"></div>
          </div>
          <div class="text-gray-500 text-xs">${skill.experience} experience</div>
        </div>
      `
        )
        .join("")}
    </div>
  </div>

  <!-- Databases -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>🗄️</span> Databases
    </div>
    <div class="space-y-3">
      ${skills.databases
        .map(
          (skill) => `
        <div class="space-y-1">
          <div class="flex justify-between items-center">
            <span class="text-cyan-400">${skill.icon} ${skill.name}</span>
            <span class="text-gray-400 text-sm">${skill.level}%</span>
          </div>
          <div class="w-full bg-gray-800 rounded-full h-2">
            <div class="bg-gradient-to-r from-red-500 to-pink-500 h-2 rounded-full" style="width: ${skill.level}%"></div>
          </div>
          <div class="text-gray-500 text-xs">${skill.experience} experience</div>
        </div>
      `
        )
        .join("")}
    </div>
  </div>

  <!-- Tools -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>🛠️</span> Tools & Technologies
    </div>
    <div class="grid grid-cols-2 gap-2">
      ${skills.tools
        .map(
          (tool) => `
        <div class="flex items-center gap-2 text-gray-300 text-sm">
          <span>${tool.icon}</span>
          <span>${tool.name}</span>
          <span class="text-gray-500 text-xs">${tool.level}%</span>
        </div>
      `
        )
        .join("")}
    </div>
  </div>

  <!-- Core Concepts -->
  <div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
    <div class="text-yellow-400 font-bold mb-3 flex items-center gap-2">
      <span>🧠</span> Core CS Concepts
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
      ${skills.concepts
        .map(
          (concept) => `
        <div class="flex items-center gap-2 text-gray-300 text-sm">
          <span class="text-green-400">${concept.icon}</span>
          <span>${concept.name}</span>
        </div>
      `
        )
        .join("")}
    </div>
  </div>
</div>
</div>`;
  };

  const getProjectsCommand = () => {
    const projects = portfolioData.projects;
    return `<div class="space-y-6">
<div class="text-green-400 text-lg font-bold mb-3">$ cat projects.json</div>

${projects
  .map(
    (project, idx) => `
<div class="border-2 border-gray-700 rounded-lg overflow-hidden bg-gray-900/50 hover:border-cyan-500 transition-all">
  <!-- Project Header -->
  <div class="bg-gradient-to-r from-gray-800 to-gray-900 p-4 border-b border-gray-700">
    <div class="flex items-start justify-between">
      <div class="flex items-center gap-3">
        <span class="text-4xl">${project.emoji}</span>
        <div>
          <div class="text-cyan-400 font-bold text-xl">${project.name}</div>
          <div class="text-gray-400 text-sm">${project.tagline}</div>
        </div>
      </div>
      <div class="bg-green-500/20 text-green-400 px-3 py-1 rounded text-xs font-bold">
        ${project.status}
      </div>
    </div>
  </div>

  <!-- Project Body -->
  <div class="p-4 space-y-4">
    <!-- Description -->
    <div>
      <div class="text-yellow-400 font-bold mb-2">📝 Overview:</div>
      <div class="text-gray-300 leading-relaxed text-sm">${
        project.description
      }</div>
    </div>

    <!-- Problem & Solution -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div class="bg-red-900/10 border border-red-500/30 rounded p-3">
        <div class="text-red-400 font-bold text-sm mb-1">❌ Problem:</div>
        <div class="text-gray-300 text-xs">${project.problemStatement}</div>
      </div>
      <div class="bg-green-900/10 border border-green-500/30 rounded p-3">
        <div class="text-green-400 font-bold text-sm mb-1">✅ Solution:</div>
        <div class="text-gray-300 text-xs">${project.solution}</div>
      </div>
    </div>

    <!-- Tech Stack -->
    <div>
      <div class="text-yellow-400 font-bold mb-2">🔧 Tech Stack:</div>
      <div class="flex flex-wrap gap-2">
        ${project.techStack
          .map(
            (tech) => `
          <span class="bg-gray-800 border border-gray-600 px-3 py-1 rounded text-sm text-cyan-400">
            ${tech.icon} ${tech.name}
          </span>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Key Features -->
    <div>
      <div class="text-yellow-400 font-bold mb-2">✨ Key Features:</div>
      <div class="grid grid-cols-1 gap-2">
        ${project.features
          .map(
            (feature) => `
          <div class="flex items-start gap-2 bg-gray-800/50 p-2 rounded">
            <span class="text-lg">${feature.icon}</span>
            <div class="flex-1">
              <div class="text-cyan-400 text-sm font-bold">${feature.title}</div>
              <div class="text-gray-400 text-xs">${feature.desc}</div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Impact -->
    <div class="bg-purple-900/10 border border-purple-500/30 rounded p-3">
      <div class="text-purple-400 font-bold mb-2">📊 Impact:</div>
      <div class="text-green-400 font-bold text-lg mb-2">${
        project.impact.metric
      }</div>
      <div class="space-y-1">
        ${project.impact.details
          .map(
            (detail) => `
          <div class="text-gray-300 text-sm">→ ${detail}</div>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Technical Highlights -->
    <div>
      <div class="text-yellow-400 font-bold mb-2">💡 Technical Highlights:</div>
      <div class="space-y-1">
        ${project.technicalHighlights
          .map(
            (highlight) => `
          <div class="text-gray-300 text-sm">• ${highlight}</div>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Links -->
    <div class="flex gap-3 pt-2 border-t border-gray-700">
      <a href="${
        project.github
      }" target="_blank" class="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm text-blue-400 transition-colors">
        <span>🔗</span> View Code
      </a>
      <a href="${
        project.demo
      }" target="_blank" class="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm text-white transition-colors">
        <span>🚀</span> Live Demo
      </a>
    </div>

    <!-- Metadata -->
    <div class="flex gap-4 text-xs text-gray-500 pt-2 border-t border-gray-700">
      <span>⏱️ Duration: ${project.duration}</span>
      <span>👥 ${project.teamSize}</span>
      <span>📂 ${project.category}</span>
    </div>
  </div>
</div>
`
  )
  .join("")}
</div>`;
  };

  const getEducationCommand = () => {
    const education = portfolioData.education;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ cat education.log</div>

${education
  .map(
    (edu) => `
<div class="border-l-4 border-cyan-500 pl-4 pb-4">
  <div class="flex items-center gap-2 mb-2">
    <span class="text-2xl">${edu.icon}</span>
    <div>
      <div class="text-cyan-400 font-bold text-lg">${edu.degree}</div>
      <div class="text-yellow-400">${edu.institution}</div>
    </div>
  </div>
  
  <div class="text-gray-400 text-sm mb-2">${edu.period}</div>
  
  ${
    edu.cgpa
      ? `<div class="text-green-400 font-bold">CGPA: ${edu.cgpa}</div>`
      : ""
  }
  ${
    edu.percentage
      ? `<div class="text-green-400 font-bold">Percentage: ${edu.percentage}</div>`
      : ""
  }
  
  ${
    edu.highlights
      ? `
    <div class="mt-3">
      <div class="text-yellow-400 text-sm font-bold mb-1">Highlights:</div>
      <div class="space-y-1">
        ${edu.highlights
          .map((h) => `<div class="text-gray-300 text-sm">→ ${h}</div>`)
          .join("")}
      </div>
    </div>
  `
      : ""
  }
  
  ${
    edu.coursework
      ? `
    <div class="mt-3">
      <div class="text-yellow-400 text-sm font-bold mb-1">Key Coursework:</div>
      <div class="flex flex-wrap gap-2 mt-2">
        ${edu.coursework
          .map(
            (course) => `
          <span class="bg-gray-800 px-2 py-1 rounded text-xs text-gray-300">${course}</span>
        `
          )
          .join("")}
      </div>
    </div>
  `
      : ""
  }
</div>
`
  )
  .join("")}
</div>`;
  };

  const getExperienceCommand = () => {
    const experience = portfolioData.experience;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ cat experience.txt</div>

${experience
  .map(
    (exp) => `
<div class="border border-gray-700 rounded-lg p-4 bg-gray-900/30">
  <div class="flex items-start justify-between mb-3">
    <div>
      <div class="text-cyan-400 font-bold text-lg">${exp.role}</div>
      <div class="text-yellow-400">${exp.company}</div>
      <div class="text-gray-400 text-sm">${exp.period}</div>
    </div>
    <span class="text-3xl">${exp.icon}</span>
  </div>
  
  <div class="text-gray-300 leading-relaxed mb-3">${exp.description}</div>
  
  ${
    exp.responsibilities.length > 0
      ? `
    <div class="space-y-1">
      ${exp.responsibilities
        .map(
          (resp) => `
        <div class="text-gray-300 text-sm">✓ ${resp}</div>
      `
        )
        .join("")}
    </div>
  `
      : ""
  }
</div>
`
  )
  .join("")}
</div>`;
  };

  const getAchievementsCommand = () => {
    const achievements = portfolioData.achievements;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ cat achievements.txt</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
  ${achievements
    .map(
      (achievement) => `
    <div class="border border-gray-700 rounded p-3 bg-gray-900/30 hover:bg-gray-900/50 transition-colors">
      <div class="flex items-center gap-2 text-gray-300">
        <span class="text-xl">${achievement.icon}</span>
        <span class="text-sm">${achievement.text}</span>
      </div>
    </div>
  `
    )
    .join("")}
</div>

${
  portfolioData.certifications
    ? `
<div class="mt-6">
  <div class="text-yellow-400 font-bold mb-3">🏆 Certifications:</div>
  <div class="space-y-2">
    ${portfolioData.certifications
      .map(
        (cert) => `
      <div class="border-l-2 border-green-500 pl-3 py-2">
        <div class="flex items-center gap-2">
          <span>${cert.icon}</span>
          <div>
            <div class="text-cyan-400 font-bold">${cert.name}</div>
            <div class="text-gray-400 text-sm">${cert.issuer} • ${cert.date}</div>
          </div>
        </div>
      </div>
    `
      )
      .join("")}
  </div>
</div>
`
    : ""
}
</div>`;
  };

  const getContactCommand = () => {
    const contact = portfolioData.personal;
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ cat contact.vcf</div>

<div class="border-2 border-cyan-500 rounded-lg p-6 bg-gray-900/50">
  <div class="text-center mb-6">
    <div class="text-3xl mb-2">👨‍💻</div>
    <div class="text-cyan-400 font-bold text-2xl">${contact.name}</div>
    <div class="text-gray-400">${contact.title}</div>
  </div>

  <div class="space-y-3">
    <div class="flex items-center gap-3 p-3 bg-gray-800/50 rounded">
      <span class="text-xl">📧</span>
      <div class="flex-1">
        <div class="text-gray-400 text-xs">Email</div>
        <a href="mailto:${contact.email}" class="text-cyan-400 hover:underline">${contact.email}</a>
      </div>
    </div>

    <div class="flex items-center gap-3 p-3 bg-gray-800/50 rounded">
      <span class="text-xl">📱</span>
      <div class="flex-1">
        <div class="text-gray-400 text-xs">Phone</div>
        <a href="tel:${contact.phone}" class="text-cyan-400 hover:underline">${contact.phone}</a>
      </div>
    </div>

    <div class="flex items-center gap-3 p-3 bg-gray-800/50 rounded">
      <span class="text-xl">🐙</span>
      <div class="flex-1">
        <div class="text-gray-400 text-xs">GitHub</div>
        <a href="${contact.github}" target
        ="_blank" class="text-cyan-400 hover:underline">${contact.github}</a>
      </div>
    </div>

    <div class="flex items-center gap-3 p-3 bg-gray-800/50 rounded">
      <span class="text-xl">💼</span>
      <div class="flex-1">
        <div class="text-gray-400 text-xs">LinkedIn</div>
        <a href="${contact.linkedin}" target="_blank" class="text-cyan-400 hover:underline">${contact.linkedin}</a>
      </div>
    </div>

    <div class="flex items-center gap-3 p-3 bg-gray-800/50 rounded">
      <span class="text-xl">📍</span>
      <div class="flex-1">
        <div class="text-gray-400 text-xs">Location</div>
        <div class="text-gray-300">${contact.location}</div>
      </div>
    </div>
  </div>

  <div class="mt-6 pt-4 border-t border-gray-700 text-center">
    <div class="text-green-400 font-bold mb-2">Let's Connect! 🤝</div>
    <div class="text-gray-400 text-sm">Feel free to reach out for collaborations, opportunities, or just a chat!</div>
  </div>
</div>
</div>`;
  };

  const getResumeCommand = () => {
    return `<div class="space-y-4">
<div class="text-green-400 text-lg font-bold mb-3">$ wget resume.pdf</div>

<div class="border border-gray-700 rounded-lg p-6 bg-gray-900/30 text-center">
  <div class="text-6xl mb-4">📄</div>
  <div class="text-cyan-400 font-bold text-xl mb-2">Resume Download</div>
  <div class="text-gray-400 mb-4">Click below to download Ujjwal's resume</div>
  
  <a href="${portfolioData.personal.resume}" download class="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-bold transition-all transform hover:scale-105">
    <span>⬇️</span>
    Download Resume (PDF)
  </a>
  
  <div class="mt-4 text-gray-500 text-sm">
    Last updated: November 2024
  </div>
</div>
</div>`;
  };

  // Easter Egg Commands
  const getWhoamiCommand = () => {
    const funFacts = [
      "🤓 A human who speaks fluent Java, Python, and Sarcasm",
      "☕ Powered by chai and curiosity",
      "💻 Professional bug creator & destroyer",
      "🌙 Night owl who codes better after midnight",
      "🎯 Future tech lead in the making",
      "🚀 Transforming caffeine into code since 2020",
    ];
    const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
    return `<div class="text-cyan-400 text-lg font-bold mb-2">$ whoami</div>
<div class="border-l-4 border-purple-500 pl-4 py-3">
  <div class="text-gray-300 text-lg">${randomFact}</div>
</div>`;
  };

  const getSudoCommand = () => {
    return `<div class="space-y-2">
<div class="text-red-400 font-bold">$ sudo make-me-hired</div>
<div class="text-yellow-400">🔐 Permission granted!</div>
<div class="text-green-400 animate-pulse">
  Accessing hiring database...<br/>
  Scanning resume...<br/>
  Matching skills: 100%<br/>
  Cultural fit: Excellent<br/>
  <br/>
  ✅ Offer letter generated successfully!<br/>
  📧 Check your email for details 😎
</div>
</div>`;
  };

  const getCoffeeCommand = () => {
    return `<div class="text-center py-4">
<div class="text-6xl mb-3 animate-bounce">☕</div>
<div class="text-yellow-400 font-bold text-lg mb-2">Brewing Java...</div>
<div class="w-64 mx-auto bg-gray-800 rounded-full h-3 mb-3">
  <div class="bg-gradient-to-r from-yellow-600 to-yellow-400 h-3 rounded-full animate-pulse" style="width: 80%"></div>
</div>
<div class="text-gray-400">Coffee.java compiled successfully!</div>
<div class="text-green-400 mt-2">☕ Your coffee is ready. Happy coding!</div>
</div>`;
  };

  const getJokeCommand = () => {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "How many programmers does it take to change a light bulb? None, that's a hardware problem! 💡",
      "Why do Java developers wear glasses? Because they don't C#! 👓",
      "A SQL query walks into a bar, walks up to two tables and asks... 'Can I JOIN you?' 🍺",
      "What's a programmer's favorite hangout place? Foo Bar! 🍻",
      "Why did the developer go broke? Because he used up all his cache! 💸",
      "How do you comfort a JavaScript bug? You console it! 🐞",
      "Why do programmers always mix up Halloween and Christmas? Because Oct 31 == Dec 25! 🎃🎄",
    ];
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    return `<div class="border border-purple-500 rounded-lg p-4 bg-purple-900/10">
<div class="text-purple-400 font-bold mb-2">😂 Random Programming Joke:</div>
<div class="text-gray-300 text-lg">${randomJoke}</div>
</div>`;
  };

  const getMatrixCommand = () => {
    setMatrixMode(true);
    setTimeout(() => setMatrixMode(false), 5000);
    return `<div class="text-center py-6">
<div class="text-green-400 font-bold text-2xl mb-4 animate-pulse">ENTERING MATRIX MODE</div>
<div class="text-green-500 text-xs font-mono">
Wake up, Neo...<br/>
The Matrix has you...<br/>
Follow the white rabbit 🐰<br/>
<br/>
Knock, knock, Neo.
</div>
</div>`;
  };

  const commands = {
    help: { action: () => getHelpCommand() },
    about: { action: () => getAboutCommand() },
    skills: { action: () => getSkillsCommand() },
    projects: { action: () => getProjectsCommand() },
    education: { action: () => getEducationCommand() },
    experience: { action: () => getExperienceCommand() },
    achievements: { action: () => getAchievementsCommand() },
    contact: { action: () => getContactCommand() },
    resume: { action: () => getResumeCommand() },
    clear: { action: () => "CLEAR" },
    banner: { action: () => getBanner() },
    whoami: { action: () => getWhoamiCommand() },
    sudo: { action: () => getSudoCommand() },
    coffee: { action: () => getCoffeeCommand() },
    joke: { action: () => getJokeCommand() },
    matrix: { action: () => getMatrixCommand() },
    hack: { action: () => getMatrixCommand() },
  };

  const handleCommand = (cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();

    setHistory((prev) => [...prev, { type: "input", content: cmd }]);

    if (!trimmedCmd) return;

    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    if (commands[trimmedCmd]) {
      const result = commands[trimmedCmd].action();
      if (result === "CLEAR") {
        setHistory([{ type: "output", content: getBanner() }]);
      } else {
        setHistory((prev) => [...prev, { type: "output", content: result }]);
      }
    } else {
      setHistory((prev) => [
        ...prev,
        {
          type: "output",
          content: `<div class="text-red-400">⚠️ Command not found: <span class="font-bold">${trimmedCmd}</span></div>
<div class="text-gray-400 mt-2">Type <span class="text-cyan-400">'help'</span> to see available commands</div>
<div class="text-gray-500 text-sm mt-1">Did you mean: ${suggestions
            .slice(0, 3)
            .map((s) => `<span class="text-purple-400">${s}</span>`)
            .join(", ")}?</div>`,
        },
      ]);
    }

    setInput("");
    setSuggestions([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (input.trim()) {
        handleCommand(input);
      }
    } else if (e.key === "Tab" && suggestions.length > 0) {
      e.preventDefault();
      setInput(suggestions[0]);
      setSuggestions([]);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setInput(commandHistory[commandHistory.length - 1 - newIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  const quickCommands = [
    "about",
    "skills",
    "projects",
    "education",
    "contact",
    "resume",
  ];

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="text-6xl mb-4"
          >
            ⚡
          </motion.div>
          <div className="text-green-400 text-2xl font-bold mb-2 animate-pulse">
            Initializing Terminal...
          </div>
          <div className="text-gray-400">Loading Ujjwal's Portfolio</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${
        matrixMode ? "bg-black" : "bg-gray-950"
      } text-green-400 font-mono p-4 transition-colors duration-500`}
    >
      {matrixMode && (
        <div className="fixed inset-0 pointer-events-none opacity-30 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-green-500 text-xs"
              style={{ left: `${Math.random() * 100}%` }}
              initial={{ y: -20 }}
              animate={{ y: "100vh" }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {String.fromCharCode(0x30a0 + Math.random() * 96)}
            </motion.div>
          ))}
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Terminal Window */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gray-900 rounded-lg shadow-2xl border border-gray-800 overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
            <div className="flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-3 h-3 rounded-full bg-red-500 cursor-pointer"
              />
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer"
              />
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-3 h-3 rounded-full bg-green-500 cursor-pointer"
              />
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <TerminalIcon size={16} className="animate-pulse" />
              <span>ujjwal@portfolio:~$</span>
            </div>
            <div className="w-16"></div>
          </div>

          {/* Command Suggestions Bar */}
          <div className="bg-gray-800/50 px-4 py-2 border-b border-gray-700 overflow-x-auto">
            <div className="flex gap-2 flex-wrap">
              {quickCommands.map((cmd) => (
                <motion.button
                  key={cmd}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCommand(cmd)}
                  className="px-3 py-1 bg-gray-700 hover:bg-cyan-600 text-cyan-400 hover:text-white rounded text-sm transition-all duration-200 border border-gray-600 hover:border-cyan-500"
                >
                  {cmd}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalRef}
            className="p-4 h-[600px] overflow-y-auto"
            onClick={() => inputRef.current?.focus()}
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "#10b981 #1f2937",
            }}
          >
            <AnimatePresence>
              {history.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mb-3"
                >
                  {item.type === "input" ? (
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 font-bold">
                        visitor@ujjwal:~$
                      </span>
                      <span className="text-gray-300">{item.content}</span>
                    </div>
                  ) : (
                    <div
                      className="text-gray-300 mb-4"
                      dangerouslySetInnerHTML={{ __html: item.content }}
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Input Line */}
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">visitor@ujjwal:~$</span>
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent border-none outline-none text-gray-300"
                  autoFocus
                  spellCheck="false"
                  autoComplete="off"
                />

                {/* Auto-suggestions */}
                {suggestions.length > 0 && input && (
                  <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-600 rounded shadow-lg z-10">
                    {suggestions.slice(0, 5).map((suggestion, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setInput(suggestion);
                          setSuggestions([]);
                          inputRef.current?.focus();
                        }}
                        className="px-3 py-2 hover:bg-gray-700 cursor-pointer text-cyan-400 text-sm"
                      >
                        {suggestion}
                      </div>
                    ))}
                    <div className="px-3 py-1 text-xs text-gray-500 border-t border-gray-700">
                      Press Tab to autocomplete
                    </div>
                  </div>
                )}
              </div>
              <span className="cursor-blink text-green-400">▊</span>
            </div>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 flex flex-wrap gap-3 justify-center"
        >
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg border border-gray-700 hover:border-cyan-500 transition-all"
          >
            <Github size={18} />
            <span className="text-sm">GitHub</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg border border-gray-700 hover:border-blue-500 transition-all"
          >
            <Linkedin size={18} />
            <span className="text-sm">LinkedIn</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={`mailto:${portfolioData.personal.email}`}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg border border-gray-700 hover:border-green-500 transition-all"
          >
            <Mail size={18} />
            <span className="text-sm">Email</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href={portfolioData.personal.resume}
            download
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg border border-green-500 transition-all text-white font-bold"
          >
            <Download size={18} />
            <span className="text-sm">Resume</span>
          </motion.a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center text-gray-500 text-sm"
        >
          <p>Made with 💚 by {portfolioData.personal.name}</p>
          <p className="mt-1">
            <Sparkles size={14} className="inline mr-1" />
            Type 'help' for available commands
          </p>
        </motion.div>
      </div>
    </div>
  );
}

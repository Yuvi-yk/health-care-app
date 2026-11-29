// Database
const jobData = {
    frontend: {
        title: "Frontend Developer",
        intro:"Frontend development focuses on building the visual and interactive parts of websites that users directly engage with. It involves technologies like HTML, CSS, and JavaScript to create responsive and attractive user interfaces. Frontend developers also work with modern frameworks such as React to improve performance and user experience. This role requires a balance of creativity and technical skills. With the growth of web applications, the demand for frontend developers is continuously increasing. It also offers opportunities in freelancing, startups, and top tech companies.",
        salary:"$75k - $130",
        trend: "Rising +15% YoY",
        scope: ["High demand for React Experts", "Growth in AI-assisted UI", "Remote-first opportunities", "Path to Design Engineering"],
        skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git", "TypeScript"]
    },
    backend: {
        title: "Backend Developer",
        intro: "Backend development deals with the server-side logic, databases, and APIs that power applications behind the scenes. Backend developers use technologies like Node.js, Python, and SQL to manage data and application functionality. They ensure that the system is secure, scalable, and efficient. This role requires strong problem-solving and logical thinking skills. As digital platforms continue to grow, backend developers are in high demand. It also opens opportunities in enterprise systems, cloud computing, and large-scale applications.",
        salary: "$85k - $165k",
        trend: "Stable +18% Growth",
        scope: ["Microservices specialization", "Cloud Security expertise", "High Fintech demand", "System Architect roles"],
        skills: ["Node.js", "Python", "SQL", "Express", "MongoDB", "Docker", "REST API"]
    },
    fullstack: {
        title: "Full Stack Developer",
        intro: "Full stack development combines both frontend and backend development skills. A full stack developer can build complete web applications from user interface to server logic. This role involves working with technologies like HTML, CSS, JavaScript, databases, and backend frameworks. It requires versatility and the ability to handle multiple aspects of development. Full stack developers are highly valued for their flexibility in projects. They are in demand across startups and companies looking for multi-skilled engineers.",
        salary: "$95k - $180k",
        trend: "Very High Demand",
        scope: ["Technical Product Management", "Startup Founding", "Consulting Opportunities", "E-commerce scaling"],
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git", "Docker"]
    },
    datascientist: {
        title: "Data Scientist",
        intro: "Data science is an advanced field that combines statistics, programming, and machine learning to extract meaningful insights from data. Data scientists use tools like Python, R, and libraries such as Pandas and Scikit-learn. They build predictive models and solve complex problems using data. This role requires strong mathematical and analytical skills. It is one of the most in-demand and high-paying careers today. Data science is widely used in industries like healthcare, finance, and technology.",
        salary: "$110k - $210k+",
        trend: "Hyper Growth +25%",
        scope: ["Predictive modeling", "Generative AI research", "Big Data Engineering", "Chief Data Officer path"],
        skills: ["Python", "Pandas", "Scikit-Learn", "Machine Learning", "Statistics", "SQL", "Tableau"]
    },
    aiml: {
        title: "AI / ML Engineer",
        intro: "AI/ML engineering focuses on building intelligent systems that can learn and make decisions from data. Engineers use frameworks like TensorFlow and PyTorch to develop machine learning models. This role involves working with algorithms, data processing, and model optimization. It requires knowledge of mathematics, programming, and problem-solving. AI/ML engineers are highly востребованы as automation and AI adoption increase. This field has applications in chatbots, recommendation systems, and self-driving technologies.",
        salary: "$130k - $250k+",
        trend: "Explosive Growth",
        scope: ["Generative AI development", "Robotics & Automation", "Neural Network Research", "High R&D Investment"],
        skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Neural Networks", "Calculus", "Linear Algebra"]
    },
    cyber: {
        title: "Cyber Security Specialist",
        intro: "Cyber security focuses on protecting systems, networks, and data from cyber threats and attacks. Professionals in this field use tools like Wireshark and knowledge of networking, Linux, and ethical hacking. They identify vulnerabilities and implement security measures. This role requires critical thinking and attention to detail. With increasing cyber threats, demand for security professionals is growing rapidly. It offers opportunities in government, banking, and IT industries",
        salary: "$90k - $175k",
        trend: "Critical Shortage",
        scope: ["Ethical Hacking", "Government Intelligence", "Fintech Security", "CISO Leadership path"],
        skills: ["Networking", "Linux", "Penetration Testing", "Cryptography", "Firewalls", "Python", "Wireshark"]
    },
    cloud: {
        title: "Cloud Architect",
        intro: "Cloud engineering involves designing, managing, and maintaining cloud-based infrastructure. Engineers work with platforms like AWS, Azure, and Google Cloud. They ensure scalability, reliability, and security of cloud systems. This role requires knowledge of networking, virtualization, and DevOps tools. Cloud computing is becoming essential for modern businesses. As a result, cloud engineers are in high demand across industries",
        salary: "$115k - $195k",
        trend: "High Adoption +20%",
        scope: ["Multi-cloud strategy", "Serverless Computing", "Global infrastructure design", "Cost Optimization"],
        skills: ["AWS", "Azure", "Docker", "Kubernetes", "Linux", "Terraform", "Networking"]
    },
    dataanalyst: {
        title: "Data Analyst",
        intro: "Data analysis involves collecting, processing, and interpreting data to help organizations make informed decisions. Data analysts use tools like Excel, SQL, and visualization platforms such as Tableau or Power BI. They identify patterns and trends to provide actionable insights. This role requires analytical thinking and attention to detail. With businesses becoming data-driven, the demand for data analysts is rapidly increasing. It also serves as a stepping stone to advanced roles like data scientist or business analyst.",
        salary: "$60k - $110k",
        trend: "Consistent +12%",
        scope: ["Business Intelligence", "Marketing Analytics", "Strategy Consulting", "Growth Hacking"],
        skills: ["SQL", "Excel", "Tableau", "Power BI", "Statistics", "Python", "Cleaning"]
    },
    mobile: {
        title: "Mobile App Developer",
        intro: "Mobile app development focuses on creating applications for smartphones and tablets. Developers use technologies like Kotlin, Swift, Flutter, and React Native. They design user-friendly and efficient mobile experiences. This role requires both creativity and programming skills. With the rapid growth of mobile users, demand for mobile developers is increasing. It also provides opportunities in startups, freelancing, and app-based businesses",
        salary: "$80k - $150k",
        trend: "Steady Growth",
        scope: ["Mobile Commerce", "Cross-platform innovation", "AR/VR Integration", "App Store Entrepreneurship"],
        skills: ["Swift", "Kotlin", "Flutter", "React Native", "Java", "Firebase", "API"]
    },
    devops: {
        title: "DevOps Engineer",
        intro: "DevOps engineering bridges the gap between development and operations teams. It focuses on automating workflows, continuous integration, and deployment processes. Engineers use tools like Docker, Kubernetes, Jenkins, and cloud platforms. This role improves software delivery speed and reliability. It requires knowledge of coding, system administration, and automation. DevOps is a critical role in modern software development and is highly in demand.",
        salary: "$100k - $185k",
        trend: "High Demand (+22%)",
        scope: ["CI/CD Pipeline mastery", "Site Reliability Engineering", "Infrastructure as Code", "Lead Operations roles"],
        skills: ["Git", "Docker", "Jenkins", "Kubernetes", "AWS", "Linux", "Terraform"]
    }
};

const resourceMapping = {
    "HTML": "https://developer.mozilla.org/en-US/docs/Web/HTML",
    "CSS": "https://css-tricks.com/",
    "JavaScript": "https://javascript.info/",
    "React": "https://react.dev/",
    "Node.js": "https://nodejs.org/",
    "Python": "https://www.python.org/",
    "SQL": "https://www.w3schools.com/sql/",
    "Docker": "https://docs.docker.com/",
    "AWS": "https://aws.amazon.com/"
};

// Event Listener for Button
document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if(analyzeBtn) {
        analyzeBtn.addEventListener('click', () => {
            const roleKey = document.getElementById('roleSelect').value;
            if(!roleKey) {
                alert("Please select a target role!");
                return;
            }

            // UI Elements
            const results = document.getElementById('results');
            const loader = document.getElementById('loader');

            // Toggle Visibility
            results.classList.add('hidden');
            loader.classList.remove('hidden');

            console.log("Analysis started for: " + roleKey);

            // Simulation of Loading
            setTimeout(() => {
                loader.classList.add('hidden');
                results.classList.remove('hidden');
                performAnalysis(roleKey);
            }, 1500);
        });
    }
});

function performAnalysis(roleKey) {
    const job = jobData[roleKey];
    const skillInput = document.getElementById('skillInput').value.toLowerCase();
    
    // Convert comma string to array
    const userSkills = skillInput.split(',')
                        .map(s => s.trim())
                        .filter(s => s !== "");

    console.log("User Skills: ", userSkills);

    const matched = job.skills.filter(s => userSkills.includes(s.toLowerCase()));
    const missing = job.skills.filter(s => !userSkills.includes(s.toLowerCase()));
    
    const score = Math.round((matched.length / job.skills.length) * 100);

    // 1. Update Intro
    document.getElementById('introCard').innerHTML = `
        <h2 style="color:#06b6d4">Role Overview: ${job.title}</h2>
        <p style="margin-top:10px; line-height:1.6;">${job.intro}</p>
    `;

    // 2. Update Score Circle
    const scoreCircle = document.getElementById('scoreCircle');
    scoreCircle.style.background = `conic-gradient(#8b5cf6 ${score}%, transparent 0%)`;
    document.getElementById('scoreVal').innerText = score + "%";

    // 3. Motivational Message
    const motMsg = document.getElementById('motivationalMessage');
    if (userSkills.length === 0) {
        motMsg.innerHTML = "<strong>Beginner Note:</strong> You're just getting started. Follow the roadmap to learn the required skills!";
    } else if (score < 50) {
        motMsg.innerText = "Good start! You need to focus on a few more industry-specific tools.";
    } else if (score < 90) {
        motMsg.innerText = "You are doing great! You are almost job-ready.";
    } else {
        motMsg.innerText = "Professional Match! Your profile is highly competitive.";
    }

    // 4. Update Skills Lists
    document.getElementById('matchedList').innerHTML = matched.length > 0 ? 
        matched.map(s => `<span class="tag match">${s}</span>`).join('') : "No matches.";
    
    document.getElementById('requiredList').innerHTML = missing.length > 0 ? 
        missing.map(s => `<span class="tag require">${s}</span>`).join('') : "None! You have it all.";

    // 5. Future Scope
    document.getElementById('salaryRange').innerText = job.salary;
    document.getElementById('jobTrend').innerText = job.trend;
    document.getElementById('futurePoints').innerHTML = job.scope.map(p => `<li>${p}</li>`).join('');

    // 6. Roadmap
    const roadmap = document.getElementById('roadmapSteps');
    roadmap.innerHTML = missing.length > 0 ? 
        missing.map((s, i) => `<div class="step"><strong>Step ${i+1}:</strong> Master ${s}</div>`).join('') :
        "<div class='step'>Skills complete! Focus on advanced projects.</div>";

    // 7. Resources
    const resGrid = document.getElementById('resourceLinks');
    const displaySkills = missing.length > 0 ? missing : job.skills;
    resGrid.innerHTML = displaySkills.map(s => {
        const link = resourceMapping[s] || `https://www.google.com/search?q=learn+${s}`;
        return `<a href="${link}" target="_blank" class="res-link">
                    <span>${s}</span> <span>Explore →</span>
                </a>`;
    }).join('');

    console.log("Analysis Complete. Score: " + score + "%");
}
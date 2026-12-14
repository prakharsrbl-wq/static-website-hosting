// =========================================
// SVG ICONS
// =========================================

const paths = {

    mail: "M3 5h18v14H3z M3 6l9 7 9-7",

    folder: "M2 5h8l2 3h10v12H2z",

    menu: "M3 6h18M3 12h18M3 18h18",

    cap: "M1 9l11-5 11 5-11 5z M6 12v5q6 5 12 0v-5M22 10v7",

    pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",

    case: "M3 7h18v13H3zM8 7V4h8v3M3 12q9 4 18 0M12 13v3",

    cloud: "M6 19a5 5 0 0 1-1-10 7 7 0 0 1 14 1 4.5 4.5 0 0 1-1 9Z",

    code: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18",

    terminal: "M3 5l7 7-7 7M13 19h8",

    network: "M9 2h6v6H9z M12 8v4H5v4m7-4h7v4M2 16h6v6H2zM16 16h6v6h-6z",

    layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",

    db: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0"

};


// Function to generate icons

function icon(key) {

    return `
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round">

            <path d="${paths[key]}"/>

        </svg>
    `;
}


// =========================================
// ARCHITECTURE DIAGRAM COMPONENT
// =========================================

function nodeBox(key, name, detail) {

    return `
        <div class="node">

            ${icon(key)}

            <strong>${name}</strong>

            <small>${detail}</small>

        </div>
    `;
}


// =========================================
// PROJECT INFORMATION
// =========================================

const projects = [

    // PROJECT 1

    {
        name: "Highly Scalable Web Application on AWS",

        tab: "Scalable application",

        status: "In progress",

        label: "Planned architecture",

        intro: `I'm designing a multi-AZ application
                that can handle traffic spikes and keep
                serving requests if an instance fails.`,

        tags: [
            "VPC",
            "EC2",
            "Auto Scaling",
            "RDS"
        ],

        notes: [

            "Design in progress",

            `The architecture and implementation are
            underway. All services in this diagram
            are planned.`,

            "Traffic and availability",

            `Route 53 will resolve the domain to CloudFront.
            CloudFront will fetch static assets from S3
            and forward application requests to a load
            balancer in public subnets.`,

            "Private infrastructure",

            `Inside a custom VPC, an Auto Scaling group
            will adjust EC2 capacity across private
            subnets in two Availability Zones.
            The instances will access a private RDS
            database. CloudWatch will track demand
            and resource health.`

        ],

        flow: `

            <div class="row">

                ${nodeBox(
                    "network",
                    "Route 53",
                    "DNS for CloudFront"
                )}

                ${nodeBox(
                    "cloud",
                    "CloudFront",
                    "CDN"
                )}

                ${nodeBox(
                    "db",
                    "S3",
                    "Static origin"
                )}

            </div>

            <div class="zone">

                Custom VPC

                ${nodeBox(
                    "network",
                    "Application Load Balancer",
                    "Public subnets"
                )}

                <div class="zone">

                    Auto Scaling group

                    <div class="row parallel">

                        ${nodeBox(
                            "terminal",
                            "EC2 · Zone A",
                            "Private subnet"
                        )}

                        ${nodeBox(
                            "terminal",
                            "EC2 · Zone B",
                            "Private subnet"
                        )}

                    </div>

                </div>

                ${nodeBox(
                    "db",
                    "Amazon RDS",
                    "Private database"
                )}

            </div>

            <small>
                CloudWatch will monitor application
                and infrastructure metrics.
            </small>

        `
    },


    // PROJECT 2

    {
        name: "Static Website Hosting on AWS Using Terraform",

        tab: "Terraform hosting",

        status: "In progress",

        label: "Target architecture · CloudFront pending",

        intro: `I'm using Terraform to provision a
                private S3 origin. CloudFront deployment
                is pending AWS account verification.`,

        tags: [
            "Terraform",
            "S3",
            "CloudFront",
            "IAM"
        ],

        notes: [

            "Work so far",

            `I configured AWS authentication,
            resolved IAM permission errors,
            addressed deprecated Terraform attributes
            and identified the account restriction
            blocking CloudFront.`,

            "Planned delivery",

            `The reusable configuration will connect
            CloudFront to a private S3 bucket using
            Origin Access Control (OAC) and a bucket
            policy. CloudFront will cache files globally.
            Route 53 and AWS Certificate Manager will
            support a custom domain with HTTPS.`

        ],

        flow: `

            ${nodeBox(
                "code",
                "Terraform",
                "Provisioning with IAM permissions"
            )}

            <div class="zone">

                Website delivery

                ${nodeBox(
                    "network",
                    "Route 53",
                    "Custom domain"
                )}

                ${nodeBox(
                    "cloud",
                    "CloudFront",
                    "HTTPS with AWS Certificate Manager"
                )}

                ${nodeBox(
                    "db",
                    "Private S3 bucket",
                    "Access via OAC and bucket policy"
                )}

            </div>

        `
    },


    // PROJECT 3

    {
        name: "Automated Website Deployment Using AWS Amplify and GitHub",

        tab: "Amplify deployment",

        status: "Deployed",

        label: "Deployed workflow",

        intro: `I connected a GitHub repository to
                Amplify Hosting and deployed a static
                portfolio over HTTPS.`,

        tags: [
            "AWS Amplify",
            "GitHub CLI",
            "Git",
            "Linux"
        ],

        notes: [

            "Repository setup",

            `I set up GitHub authentication and
            managed the HTML, CSS and JavaScript
            files in Git using Linux and GitHub CLI.`,

            "Build and deployment",

            `I configured installation and build
            commands, resolved npm dependency and
            build configuration errors, and connected
            GitHub to Amplify so commits to the
            connected branch trigger deployments.`

        ],

        flow: `

            ${nodeBox(
                "terminal",
                "Local Git repository",
                "HTML, CSS and JavaScript"
            )}

            ${nodeBox(
                "code",
                "GitHub",
                "Push to connected branch"
            )}

            ${nodeBox(
                "layers",
                "AWS Amplify",
                "Install, build and deploy"
            )}

            ${nodeBox(
                "cloud",
                "Hosted portfolio",
                "HTTPS access"
            )}

        `
    }

];


// =========================================
// SELECT HTML ELEMENTS
// =========================================

const $ = id => document.getElementById(id);


// =========================================
// GENERATE PROJECT CARDS
// =========================================

projects.forEach((project, index) => {

    const statusClass =
        project.status === "Deployed" ? "live" : "";

    const tags = project.tags.map(tag => {

        return `<span>${tag}</span>`;

    }).join("");


    const details = project.notes.map((text, position) => {

        if (position % 2 === 0) {

            return `<h4>${text}</h4>`;

        } else {

            return `<p>${text}</p>`;

        }

    }).join("");


    const projectCard = `

        <article>

            <div>

                <span class="status ${statusClass}">
                    ${project.status}
                </span>

                <h3>${project.name}</h3>

                <p>${project.intro}</p>

                <div class="tags">
                    ${tags}
                </div>

            </div>

            <details>

                <summary>Project details</summary>

                ${details}

            </details>

            <a href="#architecture" class="diagramLink">

                ${icon("network")}

                View architecture

            </a>

        </article>

    `;


    $("work").insertAdjacentHTML(
        "beforeend",
        projectCard
    );


    // Create architecture selection buttons

    const button = document.createElement("button");

    button.className = "btn";

    button.textContent = project.tab;

    button.onclick = () => choose(index);

    $("choices").append(button);

});


// =========================================
// SWITCH ARCHITECTURE DIAGRAMS
// =========================================

function choose(index) {

    const buttons = $("choices").children;

    [...buttons].forEach((button, position) => {

        button.setAttribute(
            "aria-pressed",
            index === position
        );

    });


    const project = projects[index];

    const statusClass =
        project.status === "Deployed" ? "live" : "";


    $("diagram").innerHTML = `

        <h3>${project.name}</h3>

        <span class="status ${statusClass}">

            ${project.label}

        </span>

        <div class="flow">

            ${project.flow}

        </div>

    `;
}


// Display first architecture by default

choose(0);


// Connect project cards with architecture diagrams

document.querySelectorAll(".diagramLink")
    .forEach((link, index) => {

        link.onclick = () => choose(index);

    });


// =========================================
// CONTACT INFORMATION
// =========================================

// Add your approved public links here.

const links = {

    GitHub: "",

    LinkedIn: "",

    Email: ""

};


for (const [name, url] of Object.entries(links)) {

    const element = document.createElement(
        url ? "a" : "div"
    );

    let iconName;

    if (name === "Email") {

        iconName = "mail";

    } else if (name === "GitHub") {

        iconName = "code";

    } else {

        iconName = "case";

    }


    element.innerHTML = `

        ${icon(iconName)}

        ${name}

        <small>

            ${url ? "Open" : "Coming soon"}

        </small>

    `;


    if (url) {

        element.href = url;

    }

    $("contacts").append(element);

}


// =========================================
// DISPLAY ALL ICONS
// =========================================

document.querySelectorAll("[data-icon]")
    .forEach(element => {

        element.innerHTML = icon(
            element.dataset.icon
        );

    });


// =========================================
// MOBILE NAVIGATION
// =========================================

const menu = document.querySelector(".menu");


function toggle(open) {

    $("nav").classList.toggle("open", open);

    menu.setAttribute("aria-expanded", open);

}


menu.onclick = () => {

    toggle(!$("nav").classList.contains("open"));

};


// Close menu when clicking outside

document.addEventListener("click", event => {

    if (!menu.contains(event.target)) {

        toggle(false);

    }

});


// Close menu using Escape key

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        $("nav").classList.contains("open")
    ) {

        toggle(false);

        menu.focus();

    }

});


// =========================================
// ACTIVE NAVIGATION HIGHLIGHT
// =========================================

const items = [...$("nav").children];


function current() {

    const active = items.filter(link => {

        const section = document.getElementById(
            link.hash.slice(1)
        );

        return section.getBoundingClientRect().top <= 120;

    }).pop();


    items.forEach(link => {

        link.classList.toggle(
            "active",
            link === active
        );

    });

}


window.addEventListener(
    "scroll",
    current,
    { passive: true }
);

current();
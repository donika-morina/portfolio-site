const filterBtns = Array.from(document.getElementsByClassName("filter-btn"));
const projects = Array.from(document.getElementsByClassName("project-page-link"));
const searchBar = document.getElementById("search");
let activeFilter = "Featured";

function animateProjects() {
	gsap.fromTo(
		".project-item.show",
		{
			duration: 0.3,
			opacity: 0,
			y: 150,
		},
		{
			y: 0,
			opacity: 1,
			stagger: 0.1,
			ease: "power1.inOut",
		},
	);
}

function filterProjects(activeFilter) {
	projects.forEach((project) => {
		if (!activeFilter) {
			project.parentNode.classList.add("show");
		} else {
			const tags = JSON.parse(project.dataset.tags);
			if (tags.includes(activeFilter)) {
				project.parentNode.classList.add("show");
			} else {
				project.parentNode.classList.remove("show");
			}
		}
	});
	animateProjects();
}

filterBtns.forEach((btn) => {
	btn.addEventListener("click", () => {
		if (btn.getAttribute("aria-pressed") === "true") {
			btn.setAttribute("aria-pressed", "false");
			activeFilter = null;
		} else {
			for (filter of filterBtns) {
				if (filter.getAttribute("aria-pressed") === "true") {
					filter.setAttribute("aria-pressed", "false");
					activeFilter = null;
					break;
				}
			}
			btn.setAttribute("aria-pressed", "true");
			activeFilter = btn.dataset.filter;
		}
		filterProjects(activeFilter);
	});
});

// !! This will break if I redesign the links !!
function projectMatches(content, search) {
	const titleMatch = content[0].textContent.toLowerCase().includes(search);
	const descMatch = content[1].textContent.toLowerCase().includes(search);
	const tagMatch = content[2].textContent.toLowerCase().includes(search);
	return titleMatch || descMatch || tagMatch;
}

searchBar.addEventListener("keyup", () => {
	const search = searchBar.value.toLowerCase();
	if (search === "") {
		filterProjects(activeFilter);
		return;
	}
	projects.forEach((project) => {
		const content = Array.from(project.children[0].children);
		if (projectMatches(content, search)) {
			project.parentNode.classList.add("show");
		} else {
			project.parentNode.classList.remove("show");
		}
	});
	// animateProjects();
});

filterProjects(activeFilter);
